/* Istologia in aula — «trova tu»: strutture scelte a mano, con posizione controllata sulla foto (tests/finds.mjs).
   chiave parte: [[foto, etichetta, x, y, raggio]] — x, y e raggio in frazioni (il raggio della larghezza).
   Il raggio copre la struttura: grande per un glomerulo, piccolo per un nucleo. Niente foto con il nome già stampato sopra. */
'use strict';
const FINDS = {
  'l1-0': [['adipose', 'nucleus', .547, .664, .05]],
  'l1-1': [['ep_cub', 'lumen', .31, .53, .1], ['ct_elastic', 'elastic', .30, .43, .07]],
  'l1-2': [['ep_strat', 'ct', .40, .92, .1], ['ne_motor', 'soma', .626, .605, .08]],
  'l2-0': [['ep_cub', 'cell', .48, .49, .06]],
  'l2-1': [['ep_col2', 'brush', .5, .115, .07], ['ep_pseudo2', 'goblet', .617, .41, .06]],
  'l2-2': [['ep_strat', 'papilla', .45, .42, .09], ['ep_trans2', 'umbrella', .5, .22, .08]],
  'l3-0': [['ct_loose', 'fibro', .61, .535, .06]],
  'l3-1': [['ct_reticular', 'retic', .48, .26, .07]],
  'l3-2': [['adipose2', 'adipo', .5, .35, .09]],
  'l4-0': [['cart_hyal', 'peri', .845, .27, .07], ['cart_elast', 'lacuna', .626, .51, .05]],
  'l4-1': [['bone_ground', 'havers', .39, .33, .08], ['bone_spongy', 'marrow', .733, .574, .1]],
  'l4-2': [['ossif', 'columns', .4, .5, .14]],
  'l5-0': [['bl_rbc_sem', 'plt', .62, .65, .11], ['bl_plt', 'plt', .3, .42, .12]],
  'l5-1': [['bl_neut', 'neut', .47, .42, .09], ['bl_baso', 'baso', .48, .48, .07]],
  'l5-2': [['bl_lymph', 'lymph', .54, .5, .06], ['bl_hyperseg', 'pmn', .57, .43, .13]],
  'l6-0': [['mu_skel', 'fiber', .4, .4, .07], ['mu_skel_x', 'peri', .47, .72, .06]],
  'l6-1': [['mu_card', 'cap', .333, .75, .06]],
  'l6-2': [['mu_smooth', 'vessel', .66, .47, .08], ['va_artery', 'media', .26, .52, .045]],
  'l7-0': [['ne_motor', 'dend', .43, .572, .07], ['ne_ganglion', 'soma', .23, .74, .1]],
  'l7-1': [['ne_cereb', 'purk', .512, .64, .05]],
  'l8-0': [['sk_thick', 'corneum', .5, .08, .1]],
  'l8-1': [['sk_dermis', 'papil', .4, .36, .08], ['sk_follicle', 'hair', .515, .45, .05]],
  'l8-2': [['sk_granul', 'vessel', .28, .4, .1]],
  'l9-0': [['va_artery', 'media', .26, .52, .045], ['va_arteriole', 'iel', .27, .53, .06]],
  'l9-1': [['tr_trachea', 'cilia', .5, .22, .07], ['lu_bronchiole', 'lumen', .45, .52, .07]],
  'l9-2': [['lu_lung', 'septum', .5, .66, .06], ['lu_alv', 'alv', .3, .3, .05]],
  'l10-0': [['st_fundic', 'pits', .5, .1, .08]],
  'l10-1': [['in_small2', 'villus', .42, .55, .1]],
  'l10-2': [['li_liver', 'cv', .385, .28, .07], ['pa_islet2', 'islet', .45, .45, .25]],
  'l11-0': [['ki_cortex', 'glom', .42, .43, .14], ['ki_corpuscle', 'glom', .5, .42, .19]],
  'l11-1': [['ki_medulla', 'tubule', .457, .574, .06]],
  'l11-2': [['th_thyroid', 'colloid', .21, .49, .08], ['pa_islet', 'septum', .77, .48, .05]]
};
