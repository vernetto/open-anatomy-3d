"""Punti di repere del modulo «Dentro il cranio», in millimetri nel sistema di BodyParts3D
(x: destra negativa, y: davanti negativa, z: in alto). Punti presi sulla mesh, lato destro;
build_skull.py li aggancia alla superficie, li specchia a sinistra e misura le aperture.

(tipo, ossa, punto[, secondo punto])
  hole  apertura: A dentro, B fuori; build_skull.py misura il passaggio più largo fra i due punti (canal.py)
  pt    rilievo, incavo o area riconoscibile sulla superficie dell'osso
  ind   indicato: il punto anatomico giusto, ma il modello non mostra l'apertura (o il solco)
  cav   incavo o imbocco visibile, ma cieco: nella mesh il canale non e' perforato
  vol   cavita' non scavata nel modello: ellissoide illustrativo dentro l'osso (centro, semiassi)
  air   punto in uno spazio vuoto (seni, fosse, cavità)
Il suffisso 1 = struttura mediana (un solo punto).
"""
B = dict(frontal=['FMA52734'], parietal=['FMA52788', 'FMA52789'], occipital=['FMA52735'], temporal=['FMA52738', 'FMA52739'],
         sphenoid=['FMA52736'], ethmoid=['FMA52740'], nasal=['FMA53647', 'FMA53648'], lacrimal=['FMA53645', 'FMA53646'],
         zygomatic=['FMA52892', 'FMA52893'], maxilla=['FMA53649', 'FMA53650'], palatine=['FMA53655', 'FMA53656'],
         concha=['FMA54737', 'FMA54738'], vomer=['FMA9710'], mandible=['FMA52748'], hyoid=['FMA52749'])
P = {
 # frontale
 'glabella': ('pt1', 'frontal', (-.7, -182, 1553)), 'frontalTuber': ('pt', 'frontal', (-30.6, -175.2, 1582)), 'supArch': ('pt', 'frontal', (-16, -180.5, 1554)),
 'supraorbital': ('pt', 'frontal', (-26.8, -172.7, 1550.2)), 'orbitalRoof': ('pt', 'frontal', (-30, -150, 1546)), 'lacrimalFossa': ('pt', 'frontal', (-38.2, -148.7, 1540)),
 'frontalCrest': ('pt1', 'frontal', (-.7, -168, 1556)), 'foramenCecum': ('cav1', 'frontal', (-.4, -167.4, 1541.5)), 'temporalLine': ('pt', 'frontal', (-54.4, -148.9, 1562.1)),
 'zygProcFrontal': ('pt', 'frontal', (-48.9, -160.4, 1546)),
 # parietale
 'parietalTuber': ('pt', 'parietal', (-69, -57, 1584)), 'supTempLine': ('pt', 'parietal', (-70.5, -72, 1577)), 'mmaGroove': ('pt', 'parietal', (-60, -109, 1577)),
 'sagSinusGroove': ('pt1', 'parietal', (-2, -70, 1632)), 'parietalForamen': ('ind', 'parietal', (-7, -21, 1611)), 'granular': ('pt', 'parietal', (-9, -92, 1632)),
 # occipitale
 'foramenMagnum': ('hole1', 'occipital', (-.7, -70, 1515), (-.7, -70, 1480)), 'clivus': ('pt1', 'occipital', (-.8, -96, 1513.8)), 'condyle': ('pt', 'occipital', (-21.2, -83, 1490)),
 'condylarFossa': ('pt', 'occipital', (-29.7, -65.2, 1496.9)), 'condylarCanal': ('cav', 'occipital', (-22.7, -66.8, 1497.2)), 'pharyngealTub': ('pt1', 'occipital', (-.9, -100.6, 1504)),
 'jugularTubercle': ('pt', 'occipital', (-16.5, -89, 1511.3)), 'jugularProcess': ('pt', 'occipital', (-36.5, -84.5, 1501)),
 'hypoglossal': ('cav', 'occipital', (-22.1, -86.7, 1502.4)),
 'inion': ('pt1', 'occipital', (-.8, -16.3, 1510.1)), 'supNuchal': ('pt', 'occipital', (-20, -21.6, 1508)), 'infNuchal': ('pt', 'occipital', (-19, -36, 1497)), 'extOccCrest': ('pt1', 'occipital', (-.7, -32, 1499)),
 'iop': ('pt1', 'occipital', (-.4, -20.9, 1519.6)), 'transverseGroove': ('pt', 'occipital', (-28.2, -20.9, 1520.5)), 'cerebellarFossa': ('pt', 'occipital', (-22.9, -38.7, 1501)),
 'cerebralFossa': ('pt', 'occipital', (-20, -7.2, 1536.9)), 'intOccCrest': ('pt1', 'occipital', (-.5, -36, 1503.6)),
 # temporale
 'temporalSquama': ('pt', 'temporal', (-62.8, -104, 1541.4)), 'zygProcTemporal': ('pt', 'temporal', (-61.4, -120, 1515.5)), 'mastoid': ('pt', 'temporal', (-59, -77, 1503)),
 'mastoidNotch': ('pt', 'temporal', (-47.6, -75.7, 1499.3)), 'styloid': ('pt', 'temporal', (-40.4, -97.3, 1488.5)), 'eam': ('cav', 'temporal', (-51, -92, 1512.8)),
 'tympanicPart': ('pt', 'temporal', (-50.5, -93.5, 1508)), 'mandibularFossa': ('pt', 'temporal', (-50, -104, 1518)), 'articularTubercle': ('pt', 'temporal', (-54, -113, 1514)),
 'stylomastoid': ('ind', 'temporal', (-42.5, -86.5, 1503.5)), 'mastoidForamen': ('ind', 'temporal', (-58.5, -57, 1517)), 'carotidCanal': ('cav', 'temporal', (-26.5, -94.5, 1509.5)),
 'jugularFossa': ('pt', 'temporal', (-31.5, -85.5, 1511.6)), 'petrousRidge': ('pt', 'temporal', (-31, -90, 1527)), 'petrousApex': ('pt', 'temporal', (-14.5, -103.3, 1519)),
 'arcuate': ('pt', 'temporal', (-38, -89.5, 1529.5)), 'tegmen': ('pt', 'temporal', (-43, -98, 1526)), 'iam': ('cav', 'temporal', (-25.7, -91.5, 1518.3)),
 'sigmoidGroove': ('pt', 'temporal', (-52, -76, 1514)), 'trigeminalImp': ('ind', 'temporal', (-17.5, -101, 1521)), 'vestibularAq': ('ind', 'temporal', (-33.5, -85, 1518.5)),
 'petrotympanic': ('ind', 'temporal', (-44, -101, 1517)), 'greaterPetrosal': ('ind', 'temporal', (-28, -100, 1522.5)),
 # sfenoide
 'sella': ('pt1', 'sphenoid', (-.8, -112.6, 1529.8)), 'tuberculumSellae': ('pt1', 'sphenoid', (-.8, -119.4, 1534.5)), 'dorsumSellae': ('pt1', 'sphenoid', (-.8, -106.1, 1537.6)),
 'antClinoid': ('pt', 'sphenoid', (-13.4, -117, 1539.4)), 'postClinoid': ('pt', 'sphenoid', (-7.6, -106.7, 1537.6)), 'chiasmaticSulcus': ('pt1', 'sphenoid', (-.7, -122, 1539.2)),
 'jugum': ('pt1', 'sphenoid', (-.7, -131, 1541.4)), 'lesserWing': ('pt', 'sphenoid', (-24, -127.5, 1544)), 'greaterWing': ('pt', 'sphenoid', (-29, -120, 1521)),
 'carotidSulcus': ('pt', 'sphenoid', (-10.6, -110, 1527)), 'opticCanal': ('cav', 'sphenoid', (-11.2, -124.2, 1538.8)),
 'sof': ('hole', 'sphenoid', (-22, -123, 1534), (-24.5, -143, 1537), (-17.6, -131, 1535.6)), 'rotundum': ('hole', 'sphenoid', (-17.8, -116, 1527.5), (-16.2, -132, 1527.8)),
 'ovale': ('hole', 'sphenoid', (-24, -113, 1524), (-23.3, -106, 1505)), 'spinosum': ('ind', 'sphenoid', (-29.2, -107.2, 1516.4)), 'sphenoidSpine': ('pt', 'sphenoid', (-31.5, -105.5, 1505.5)),
 'latPterygoid': ('pt', 'sphenoid', (-26.5, -123, 1502)), 'medPterygoid': ('pt', 'sphenoid', (-13, -127, 1500)), 'hamulus': ('pt', 'sphenoid', (-13.3, -129.6, 1490.5)),
 'pterygoidFossa': ('pt', 'sphenoid', (-18, -129, 1501)), 'scaphoidFossa': ('pt', 'sphenoid', (-16.5, -118.5, 1512.8)), 'pterygoidCanal': ('ind', 'sphenoid', (-14.5, -108.6, 1515)),
 'infratempSurface': ('pt', 'sphenoid', (-34, -121, 1517)), 'orbitalGreaterWing': ('pt', 'sphenoid', (-28, -138, 1530)), 'tempGreaterWing': ('pt', 'sphenoid', (-45, -136, 1540)),
 # etmoide
 'cristaGalli': ('pt1', 'ethmoid', (-.6, -161.5, 1541.4)), 'cribriform': ('ind', 'ethmoid', (-3.6, -152, 1531)), 'lamPapyracea': ('pt', 'ethmoid', (-14.6, -147, 1527)),
 'perpPlate': ('ind1', 'ethmoid', (-.8, -156, 1514)), 'middleConcha': ('pt', 'ethmoid', (-4.7, -144.6, 1510.7)), 'supConcha': ('ind', 'ethmoid', (-4.6, -137, 1517)),
 'antEthmoidal': ('ind', 'ethmoid', (-12.6, -155, 1533)), 'postEthmoidal': ('ind', 'ethmoid', (-13, -143, 1532.5)),
 # faccia
 'nasalBridge': ('pt', 'nasal', (-4.2, -183, 1530.7)), 'piriform': ('air1', 'maxilla', (-1.5, -181.5, 1502)), 'antNasalSpine': ('pt1', 'maxilla', (-1.2, -183.5, 1492)),
 'lacrimalSac': ('pt', 'lacrimal', (-13.8, -166.5, 1521)), 'nasolacrimal': ('ind', 'lacrimal', (-13.2, -163.8, 1513.5)),
 'infraorbital': ('cav', 'maxilla', (-27, -168.2, 1504.4)), 'infraorbitalGroove': ('ind', 'maxilla', (-27.5, -153, 1514.5)), 'canineFossa': ('pt', 'maxilla', (-28, -164, 1494)), 'orbitalFloor': ('pt', 'maxilla', (-22.4, -158, 1512)),
 'frontalProcMax': ('pt', 'maxilla', (-9.3, -176.7, 1528)), 'zygProcMax': ('pt', 'maxilla', (-38.3, -163.1, 1498.2)), 'alveolarMax': ('pt', 'maxilla', (-22.5, -172, 1478.5)), 'palatineProc': ('pt', 'maxilla', (-9, -162, 1486.3)),
 'maxTuberosity': ('pt', 'maxilla', (-29, -139.5, 1493)), 'incisive': ('cav1', 'maxilla', (-.9, -176.2, 1483.3)), 'zygomaticofacial': ('cav', 'zygomatic', (-50.3, -152.5, 1515.7)),
 'zygBody': ('pt', 'zygomatic', (-49.5, -155, 1505)), 'frontalProcZyg': ('pt', 'zygomatic', (-49.5, -155, 1531)), 'temporalProcZyg': ('pt', 'zygomatic', (-57.5, -141, 1512)), 'zygomaticotemporal': ('ind', 'zygomatic', (-46.5, -145.5, 1522)),
 'horizPalatine': ('pt', 'palatine', (-6.5, -146, 1486.5)), 'perpPalatine': ('pt', 'palatine', (-11, -139, 1503)), 'greaterPalatine': ('ind', 'palatine', (-16.2, -147, 1485)), 'lesserPalatine': ('ind', 'palatine', (-17.5, -140.5, 1483.5)),
 'sphenopalatine': ('hole', 'palatine', (-6, -136, 1509.7), (-24, -136, 1509.7)), 'postNasalSpine': ('pt1', 'palatine', (-1.6, -136.5, 1487.5)),
 'infConcha': ('pt', 'concha', (-5.3, -154, 1500.6)), 'choana': ('air', 'vomer', (-7.5, -130, 1501)),
 # mandibola, ioide
 'mandCondyle': ('pt', 'mandible', (-47, -106.5, 1514)), 'mandNeck': ('pt', 'mandible', (-46.5, -108, 1504)), 'coronoid': ('pt', 'mandible', (-43.6, -138, 1500)), 'mandNotch': ('pt', 'mandible', (-42.9, -126, 1494.5)),
 'mandRamus': ('pt', 'mandible', (-43.8, -123, 1481)), 'mandAngle': ('pt', 'mandible', (-39.4, -110, 1466)), 'mandBody': ('pt', 'mandible', (-34, -149, 1455)), 'mandibularForamen': ('cav', 'mandible', (-35.8, -121.1, 1479)),
 'lingula': ('pt', 'mandible', (-34, -121.5, 1483.8)), 'mylohyoid': ('pt', 'mandible', (-27, -135, 1465)), 'obliqueLine': ('pt', 'mandible', (-37, -144.2, 1469.7)), 'mentalForamen': ('cav', 'mandible', (-22.7, -163, 1450.5)),
 'mentalProt': ('pt1', 'mandible', (-.7, -176.5, 1443.5)), 'genialTub': ('pt1', 'mandible', (-.7, -165.7, 1443.8)), 'alveolarMand': ('pt', 'mandible', (-21, -163.5, 1459)),
 'hyoidBody': ('pt1', 'hyoid', (-.7, -135, 1436.5)), 'hyoidGreater': ('pt', 'hyoid', (-19, -112, 1447)), 'hyoidLesser': ('pt', 'hyoid', (-10.5, -131, 1442.5)),
 # punti di incontro delle suture
 'pterion': ('pt', 'sphenoid', (-51, -132.5, 1551.5)), 'asterion': ('pt', 'temporal', (-59, -47.8, 1525.5)), 'nasion': ('pt1', 'frontal', (-.8, -179.5, 1540)), 'bregma': ('pt1', 'frontal', (-1.7, -118.7, 1631)), 'lambda': ('pt1', 'occipital', (-1, -5.7, 1588)),
 # aperture fra più ossa
 'jugularForamen': ('hole', 'temporal', (-27, -80, 1517), (-30.5, -88.5, 1497)), 'lacerum': ('hole', 'temporal', (-11.3, -106.8, 1523), (-11.8, -107, 1509)),
 'iof': ('hole', 'maxilla', (-31, -149, 1523), (-35, -138, 1511)), 'pterygomaxillary': ('hole', 'maxilla', (-27, -134.5, 1511), (-38, -132, 1507)),
 # spazi
 'frontalSinus': ('vol', 'frontal', (-8.5, -174.5, 1551.5), (7, 2.4, 7)), 'maxillarySinus': ('air', 'maxilla', (-24, -153, 1500)), 'sphenoidSinus': ('air', 'sphenoid', (-9, -130, 1533.2)), 'ethmoidCells': ('vol', 'ethmoid', (-9.5, -150, 1524), (2.8, 10, 4.2)),
 'mastoidCells': ('vol', 'temporal', (-56, -75, 1511), (4, 6, 6)), 'nasalCavity': ('air', 'maxilla', (-6, -162, 1505)), 'supMeatus': ('ind', 'ethmoid', (-6, -139, 1514)), 'midMeatus': ('air', 'maxilla', (-9.6, -153, 1509)), 'infMeatus': ('air', 'maxilla', (-12, -147, 1497)),
 'orbit': ('air', 'frontal', (-29, -160, 1530)), 'temporalFossa': ('pt', 'temporal', (-51, -128, 1533)), 'infratemporalFossa': ('air', 'mandible', (-35, -126, 1504)), 'pterygopalatine': ('air', 'palatine', (-20, -134.2, 1514)),
 'tmj': ('air', 'mandible', (-48.5, -104.5, 1516.3)), 'nasalSeptum': ('pt1', 'vomer', (-1.6, -152, 1507)),
}
SUT = {  # contatto fra due gruppi di ossa: (A, B, filtro)
 'coronal': (['FMA52734'], ['FMA52788', 'FMA52789'], None), 'sagittal': (['FMA52788'], ['FMA52789'], None), 'lambdoid': (['FMA52735'], ['FMA52788', 'FMA52789'], None),
 'squamousR': (['FMA52738'], ['FMA52788'], 'y<-72'), 'squamousL': (['FMA52739'], ['FMA52789'], 'y<-72'), 'parietomastoidR': (['FMA52738'], ['FMA52788'], 'y>-73'), 'parietomastoidL': (['FMA52739'], ['FMA52789'], 'y>-73'),
 'occipitomastoidR': (['FMA52738'], ['FMA52735'], 'y>-76'), 'occipitomastoidL': (['FMA52739'], ['FMA52735'], 'y>-76'),
 'sphenofrontalR': (['FMA52736'], ['FMA52734'], 'x<-37', 2.6), 'sphenofrontalL': (['FMA52736'], ['FMA52734'], 'x>36', 2.6), 'sphenosquamosalR': (['FMA52736'], ['FMA52738'], 'x<-34'), 'sphenosquamosalL': (['FMA52736'], ['FMA52739'], 'x>33'),
 'sphenoparietalR': (['FMA52736'], ['FMA52788'], None), 'sphenoparietalL': (['FMA52736'], ['FMA52789'], None),
 'frontozygomaticR': (['FMA52734'], ['FMA52892'], None), 'frontozygomaticL': (['FMA52734'], ['FMA52893'], None), 'zygomaticomaxillaryR': (['FMA52892'], ['FMA53649'], None), 'zygomaticomaxillaryL': (['FMA52893'], ['FMA53650'], None),
 'temporozygomaticR': (['FMA52892'], ['FMA52738'], None), 'temporozygomaticL': (['FMA52893'], ['FMA52739'], None),
 'frontonasal': (['FMA52734'], ['FMA53647', 'FMA53648'], None), 'internasal': (['FMA53647'], ['FMA53648'], None), 'intermaxillary': (['FMA53649'], ['FMA53650'], 'y<-176'), 'medianPalatine': (['FMA53649', 'FMA53655'], ['FMA53650', 'FMA53656'], '(z<1488.5)&(y>-177)'),
 'transversePalatine': (['FMA53649', 'FMA53650'], ['FMA53655', 'FMA53656'], 'z<1489'), 'sphenooccipital': (['FMA52736'], ['FMA52735'], None), 'petrooccipitalR': (['FMA52738'], ['FMA52735'], 'y<-82'), 'petrooccipitalL': (['FMA52739'], ['FMA52735'], 'y<-82'),
}
