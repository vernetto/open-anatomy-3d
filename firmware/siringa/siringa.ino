/* Accessi e procedure – firmware della siringa con sensori (vedi docs/siringa-reale.md).

   Scheda: Adafruit QT Py RP2040 (core «Raspberry Pi Pico/RP2040» di Earle Philhower) o Raspberry Pi Pico.
   Sensori (I2C, connettori STEMMA QT / Qwiic in catena):
     - BNO085 (Adafruit 4754): orientamento, report GAME_ROTATION_VECTOR (senza magnetometro)
     - profondità, una delle due:
         PROFONDITA_HALL  -> TMAG5273 (SparkFun SEN-23880/23881) + magnete sull'ago retrattile
         PROFONDITA_LASER -> VL6180X (Adafruit 3316) puntato verso la cute, parallelo all'ago
   Contatti facoltativi nel braccio di silicone (sangue finto conduttivo, filo-nervo): l'ago è collegato a GND,
   vena, arteria e nervo ai pin PIN_VENA, PIN_ARTERIA, PIN_NERVO (INPUT_PULLUP: LOW = contatto).

   Uscita su USB seriale (115200), 50 righe al secondo:
     {"q":[w,x,y,z],"d":12.3,"c":"vein"}
   Comandi dalla seriale:  ?  identificazione   ·   r  attiva/disattiva il valore grezzo del sensore di profondità ("raw")
   Librerie (Gestore librerie di Arduino): «Adafruit BNO08x», «SparkFun TMAG5273», «Adafruit_VL6180X».
   NB: non ancora provato sull'hardware; le tabelle di profondità vanno misurate sulla siringa costruita. */

#include <Wire.h>
#include <Adafruit_BNO08x.h>

// ---------- scelte di costruzione ----------
#define PROFONDITA_HALL          // oppure: #define PROFONDITA_LASER
#define BUS Wire1                // QT Py RP2040: il connettore STEMMA QT è su Wire1. Raspberry Pi Pico: Wire
#define USA_CONTATTI 1           // 0 se il braccio non ha contatti elettrici
const int PIN_VENA = A0, PIN_ARTERIA = A1, PIN_NERVO = A2;
const unsigned long PERIODO_MS = 20;   // 50 letture al secondo

#ifdef PROFONDITA_HALL
#include <SparkFun_TMAG5273_Arduino_Library.h>
TMAG5273 hall;
/* Tabella intensità del campo (mT) -> rientro dell'ago (mm). Il campo cala allontanando il magnete dal sensore.
   Per compilarla: comando «r», poi spingi l'ago contro un righello a 0, 5, 10 … mm e annota il valore "raw". */
const float TAB_B[]  = { 60.0, 30.0, 15.0, 8.0, 4.5, 2.8, 1.8 };   // valori d'esempio, da misurare
const float TAB_MM[] = {  0.0,  5.0, 10.0, 15.0, 20.0, 25.0, 30.0 };
#endif
#ifdef PROFONDITA_LASER
#include <Adafruit_VL6180X.h>
Adafruit_VL6180X laser;
/* Distanza misurata con l'ago appena appoggiato alla cute (profondità 0), in mm: da misurare. */
const float DIST_ZERO_MM = 40.0;
#endif

Adafruit_BNO08x bno(-1);
sh2_SensorValue_t val;
float q[4] = { 1, 0, 0, 0 };
bool raw = false;

void reports() { bno.enableReport(SH2_GAME_ROTATION_VECTOR, PERIODO_MS * 1000UL / 2); }

float interp(float x, const float *X, const float *Y, int n) {   // X decrescente
  if (x >= X[0]) return Y[0];
  for (int i = 1; i < n; i++) if (x >= X[i]) { float t = (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[i - 1] + t * (Y[i] - Y[i - 1]); }
  return Y[n - 1];
}

float profondita(float &grezzo) {
#ifdef PROFONDITA_HALL
  float bx = hall.getXData(), by = hall.getYData(), bz = hall.getZData();
  grezzo = sqrt(bx * bx + by * by + bz * bz);
  return interp(grezzo, TAB_B, TAB_MM, sizeof(TAB_B) / sizeof(TAB_B[0]));
#else
  uint8_t r = laser.readRange();
  if (laser.readRangeStatus() != VL6180X_ERROR_NONE) { grezzo = -1; return 0; }
  grezzo = r;
  float d = DIST_ZERO_MM - r;
  return d > 0 ? d : 0;
#endif
}

const char *contatto() {
#if USA_CONTATTI
  if (digitalRead(PIN_NERVO) == LOW) return "nerve";
  if (digitalRead(PIN_ARTERIA) == LOW) return "artery";
  if (digitalRead(PIN_VENA) == LOW) return "vein";
#endif
  return nullptr;
}

void setup() {
  Serial.begin(115200);
  unsigned long t0 = millis(); while (!Serial && millis() - t0 < 3000) {}
  BUS.begin();
  if (!bno.begin_I2C(BNO08x_I2CADDR_DEFAULT, &BUS)) { Serial.println("{\"error\":\"BNO085 non trovato\"}"); }
  reports();
#ifdef PROFONDITA_HALL
  if (hall.begin(TMAG5273_I2C_ADDRESS_INITIAL, BUS) != 1) Serial.println("{\"error\":\"TMAG5273 non trovato\"}");
#endif
#ifdef PROFONDITA_LASER
  if (!laser.begin(&BUS)) Serial.println("{\"error\":\"VL6180X non trovato\"}");
#endif
#if USA_CONTATTI
  pinMode(PIN_VENA, INPUT_PULLUP); pinMode(PIN_ARTERIA, INPUT_PULLUP); pinMode(PIN_NERVO, INPUT_PULLUP);
#endif
}

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '?') Serial.println("{\"id\":\"vap-syringe\",\"v\":1}");
    if (c == 'r') raw = !raw;
  }
  if (bno.wasReset()) reports();
  while (bno.getSensorEvent(&val)) {
    if (val.sensorId == SH2_GAME_ROTATION_VECTOR) {
      q[0] = val.un.gameRotationVector.real; q[1] = val.un.gameRotationVector.i;
      q[2] = val.un.gameRotationVector.j;    q[3] = val.un.gameRotationVector.k;
    }
  }
  static unsigned long last = 0;
  if (millis() - last < PERIODO_MS) return;
  last = millis();
  float grezzo = 0, d = profondita(grezzo);
  const char *c = contatto();
  Serial.print("{\"q\":[");
  for (int i = 0; i < 4; i++) { Serial.print(q[i], 4); if (i < 3) Serial.print(','); }
  Serial.print("],\"d\":"); Serial.print(d, 1);
  Serial.print(",\"c\":"); if (c) { Serial.print('"'); Serial.print(c); Serial.print('"'); } else Serial.print("null");
  if (raw) { Serial.print(",\"raw\":"); Serial.print(grezzo, 2); }
  Serial.println("}");
}
