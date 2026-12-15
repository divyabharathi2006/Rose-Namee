// Rose Nova. Open index.html in any modern browser.
// Each language uses its likely script or the original spelling.
// These are approximate renderings of a personal name.
function roseNova() {
const catalog = [
  {"tag":"ab","lang":"Abkhazian","name":"Дивьябхарати"},
  {"tag":"ace","lang":"Acehnese","name":"Divyabharathi"},
  {"tag":"ach","lang":"Acoli","name":"Divyabharathi"},
  {"tag":"ada","lang":"Adangme","name":"Divyabharathi"},
  {"tag":"ady","lang":"Adyghe","name":"Дивьябхарати"},
  {"tag":"aa","lang":"Afar","name":"Divyabharathi"},
  {"tag":"afh","lang":"Afrihili","name":"Divyabharathi"},
  {"tag":"af","lang":"Afrikaans","name":"Divyabharathi"},
  {"tag":"agq","lang":"Aghem","name":"Divyabharathi"},
  {"tag":"ain","lang":"Ainu","name":"ディヴィヤバーラティ"},
  {"tag":"ak","lang":"Akan","name":"Divyabharathi"},
  {"tag":"akk","lang":"Akkadian","name":"Divyabharathi"},
  {"tag":"bss","lang":"Akoose","name":"Divyabharathi"},
  {"tag":"akz","lang":"Alabama","name":"Divyabharathi"},
  {"tag":"sq","lang":"Albanian","name":"Divyabharathi"},
  {"tag":"ale","lang":"Aleut","name":"Divyabharathi"},
  {"tag":"arq","lang":"Algerian Arabic","name":"ديفيا بهاراتي"},
  {"tag":"ase","lang":"American Sign Language","name":"Divyabharathi"},
  {"tag":"am","lang":"Amharic","name":"ዲቪያባራቲ"},
  {"tag":"egy","lang":"Ancient Egyptian","name":"Divyabharathi"},
  {"tag":"grc","lang":"Ancient Greek","name":"Ντίβια Μπάρατι"},
  {"tag":"anp","lang":"Angika","name":"दिव्यभारती"},
  {"tag":"blo","lang":"Anii","name":"Divyabharathi"},
  {"tag":"njo","lang":"Ao Naga","name":"Divyabharathi"},
  {"tag":"ar","lang":"Arabic","name":"ديفيا بهاراتي"},
  {"tag":"an","lang":"Aragonese","name":"Divyabharathi"},
  {"tag":"arc","lang":"Aramaic","name":"Divyabharathi"},
  {"tag":"aro","lang":"Araona","name":"Divyabharathi"},
  {"tag":"arp","lang":"Arapaho","name":"Divyabharathi"},
  {"tag":"arw","lang":"Arawak","name":"Divyabharathi"},
  {"tag":"hy","lang":"Armenian","name":"Դիվյաբհարաթի"},
  {"tag":"rup","lang":"Aromanian","name":"Divyabharathi"},
  {"tag":"frp","lang":"Arpitan","name":"Divyabharathi"},
  {"tag":"as","lang":"Assamese","name":"দিব্যভারতী"},
  {"tag":"ast","lang":"Asturian","name":"Divyabharathi"},
  {"tag":"asa","lang":"Asu","name":"Divyabharathi"},
  {"tag":"atj","lang":"Atikamekw","name":"Divyabharathi"},
  {"tag":"cch","lang":"Atsam","name":"Divyabharathi"},
  {"tag":"av","lang":"Avaric","name":"Дивьябхарати"},
  {"tag":"ae","lang":"Avestan","name":"Divyabharathi"},
  {"tag":"awa","lang":"Awadhi","name":"दिव्यभारती"},
  {"tag":"ay","lang":"Aymara","name":"Divyabharathi"},
  {"tag":"az","lang":"Azerbaijani","name":"Divyabharathi"},
  {"tag":"bfq","lang":"Badaga","name":"திவ்யபாரதி"},
  {"tag":"ksf","lang":"Bafia","name":"Divyabharathi"},
  {"tag":"bfd","lang":"Bafut","name":"Divyabharathi"},
  {"tag":"bqi","lang":"Bakhtiari","name":"ديفيا بهاراتي"},
  {"tag":"ban","lang":"Balinese","name":"Divyabharathi"},
  {"tag":"bal","lang":"Baluchi","name":"ديفيا بهاراتي"},
  {"tag":"bm","lang":"Bambara","name":"Divyabharathi"},
  {"tag":"bax","lang":"Bamun","name":"Divyabharathi"},
  {"tag":"bn","lang":"Bangla","name":"দিব্যভারতী"},
  {"tag":"bjn","lang":"Banjar","name":"Divyabharathi"},
  {"tag":"bas","lang":"Basaa","name":"Divyabharathi"},
  {"tag":"ba","lang":"Bashkir","name":"Дивьябхарати"},
  {"tag":"eu","lang":"Basque","name":"Divyabharathi"},
  {"tag":"bbc","lang":"Batak Toba","name":"Divyabharathi"},
  {"tag":"bar","lang":"Bavarian","name":"Divyabharathi"},
  {"tag":"bej","lang":"Beja","name":"ديفيا بهاراتي"},
  {"tag":"be","lang":"Belarusian","name":"Дивьябхарати"},
  {"tag":"bem","lang":"Bemba","name":"Divyabharathi"},
  {"tag":"bez","lang":"Bena","name":"Divyabharathi"},
  {"tag":"bew","lang":"Betawi","name":"Divyabharathi"},
  {"tag":"bho","lang":"Bhojpuri","name":"दिव्यभारती"},
  {"tag":"bik","lang":"Bikol","name":"Divyabharathi"},
  {"tag":"bin","lang":"Bini","name":"Divyabharathi"},
  {"tag":"bpy","lang":"Bishnupriya","name":"দিব্যভারতী"},
  {"tag":"bi","lang":"Bislama","name":"Divyabharathi"},
  {"tag":"byn","lang":"Blin","name":"ዲቪያባራቲ"},
  {"tag":"zbl","lang":"Blissymbols","name":"Divyabharathi"},
  {"tag":"brx","lang":"Bodo","name":"दिव्यभारती"},
  {"tag":"bs","lang":"Bosnian","name":"Divyabharathi"},
  {"tag":"brh","lang":"Brahui","name":"ديفيا بهاراتي"},
  {"tag":"bra","lang":"Braj","name":"दिव्यभारती"},
  {"tag":"br","lang":"Breton","name":"Divyabharathi"},
  {"tag":"bug","lang":"Buginese","name":"Divyabharathi"},
  {"tag":"bg","lang":"Bulgarian","name":"Дивьябхарати"},
  {"tag":"bum","lang":"Bulu","name":"Divyabharathi"},
  {"tag":"bua","lang":"Buriat","name":"Дивьябхарати"},
  {"tag":"my","lang":"Burmese","name":"ဒီဗျာဘာရတီ"},
  {"tag":"cad","lang":"Caddo","name":"Divyabharathi"},
  {"tag":"frc","lang":"Cajun French","name":"Divyabharathi"},
  {"tag":"yue","lang":"Cantonese","name":"迪維亞巴拉蒂"},
  {"tag":"cps","lang":"Capiznon","name":"Divyabharathi"},
  {"tag":"car","lang":"Carib","name":"Divyabharathi"},
  {"tag":"crr","lang":"Carolina Algonquian","name":"Divyabharathi"},
  {"tag":"ca","lang":"Catalan","name":"Divyabharathi"},
  {"tag":"cay","lang":"Cayuga","name":"Divyabharathi"},
  {"tag":"ceb","lang":"Cebuano","name":"Divyabharathi"},
  {"tag":"tzm","lang":"Central Atlas Tamazight","name":"Divyabharathi"},
  {"tag":"dtp","lang":"Central Dusun","name":"Divyabharathi"},
  {"tag":"ckb","lang":"Central Kurdish","name":"ديفيا بهاراتي"},
  {"tag":"ojc","lang":"Central Ojibwa","name":"Divyabharathi"},
  {"tag":"esu","lang":"Central Yupik","name":"Divyabharathi"},
  {"tag":"shu","lang":"Chadian Arabic","name":"ديفيا بهاراتي"},
  {"tag":"chg","lang":"Chagatai","name":"ديفيا بهاراتي"},
  {"tag":"ccp","lang":"Chakma","name":"Divyabharathi"},
  {"tag":"ch","lang":"Chamorro","name":"Divyabharathi"},
  {"tag":"ce","lang":"Chechen","name":"Дивьябхарати"},
  {"tag":"chr","lang":"Cherokee","name":"Divyabharathi"},
  {"tag":"chy","lang":"Cheyenne","name":"Divyabharathi"},
  {"tag":"chb","lang":"Chibcha","name":"Divyabharathi"},
  {"tag":"cic","lang":"Chickasaw","name":"Divyabharathi"},
  {"tag":"cgg","lang":"Chiga","name":"Divyabharathi"},
  {"tag":"clc","lang":"Chilcotin","name":"Divyabharathi"},
  {"tag":"qug","lang":"Chimborazo Highland Quichua","name":"Divyabharathi"},
  {"tag":"zh","lang":"Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"chn","lang":"Chinook Jargon","name":"Divyabharathi"},
  {"tag":"chp","lang":"Chipewyan","name":"Divyabharathi"},
  {"tag":"cho","lang":"Choctaw","name":"Divyabharathi"},
  {"tag":"cu","lang":"Church Slavic","name":"Дивьябхарати"},
  {"tag":"chk","lang":"Chuukese","name":"Divyabharathi"},
  {"tag":"cv","lang":"Chuvash","name":"Дивьябхарати"},
  {"tag":"nwc","lang":"Classical Newari","name":"Divyabharathi"},
  {"tag":"syc","lang":"Classical Syriac","name":"Divyabharathi"},
  {"tag":"ksh","lang":"Colognian","name":"Divyabharathi"},
  {"tag":"swb","lang":"Comorian","name":"ديفيا بهاراتي"},
  {"tag":"cop","lang":"Coptic","name":"Divyabharathi"},
  {"tag":"kw","lang":"Cornish","name":"Divyabharathi"},
  {"tag":"co","lang":"Corsican","name":"Divyabharathi"},
  {"tag":"cr","lang":"Cree","name":"Divyabharathi"},
  {"tag":"crh","lang":"Crimean Tatar","name":"Дивьябхарати"},
  {"tag":"hr","lang":"Croatian","name":"Divyabharathi"},
  {"tag":"cs","lang":"Czech","name":"Divyabharathi"},
  {"tag":"dak","lang":"Dakota","name":"Divyabharathi"},
  {"tag":"da","lang":"Danish","name":"Divyabharathi"},
  {"tag":"dar","lang":"Dargwa","name":"Дивьябхарати"},
  {"tag":"dzg","lang":"Dazaga","name":"Divyabharathi"},
  {"tag":"del","lang":"Delaware","name":"Divyabharathi"},
  {"tag":"din","lang":"Dinka","name":"Divyabharathi"},
  {"tag":"dv","lang":"Divehi","name":"Divyabharathi"},
  {"tag":"doi","lang":"Dogri","name":"दिव्यभारती"},
  {"tag":"dgr","lang":"Dogrib","name":"Divyabharathi"},
  {"tag":"dua","lang":"Duala","name":"Divyabharathi"},
  {"tag":"nl","lang":"Dutch","name":"Divyabharathi"},
  {"tag":"dyu","lang":"Dyula","name":"Divyabharathi"},
  {"tag":"dz","lang":"Dzongkha","name":"Divyabharathi"},
  {"tag":"frs","lang":"Eastern Frisian","name":"Divyabharathi"},
  {"tag":"efi","lang":"Efik","name":"Divyabharathi"},
  {"tag":"arz","lang":"Egyptian Arabic","name":"ديفيا بهاراتي"},
  {"tag":"eka","lang":"Ekajuk","name":"Divyabharathi"},
  {"tag":"elx","lang":"Elamite","name":"Divyabharathi"},
  {"tag":"ebu","lang":"Embu","name":"Divyabharathi"},
  {"tag":"egl","lang":"Emilian","name":"Divyabharathi"},
  {"tag":"en","lang":"English","name":"Divyabharathi"},
  {"tag":"myv","lang":"Erzya","name":"Дивьябхарати"},
  {"tag":"eo","lang":"Esperanto","name":"Divyabharathi"},
  {"tag":"et","lang":"Estonian","name":"Divyabharathi"},
  {"tag":"ee","lang":"Ewe","name":"Divyabharathi"},
  {"tag":"ewo","lang":"Ewondo","name":"Divyabharathi"},
  {"tag":"ext","lang":"Extremaduran","name":"Divyabharathi"},
  {"tag":"fan","lang":"Fang","name":"Divyabharathi"},
  {"tag":"fo","lang":"Faroese","name":"Divyabharathi"},
  {"tag":"hif","lang":"Fiji Hindi","name":"दिव्यभारती"},
  {"tag":"fj","lang":"Fijian","name":"Divyabharathi"},
  {"tag":"fil","lang":"Filipino","name":"Divyabharathi"},
  {"tag":"fi","lang":"Finnish","name":"Divyabharathi"},
  {"tag":"fon","lang":"Fon","name":"Divyabharathi"},
  {"tag":"gur","lang":"Frafra","name":"Divyabharathi"},
  {"tag":"fr","lang":"French","name":"Divyabharathi"},
  {"tag":"fur","lang":"Friulian","name":"Divyabharathi"},
  {"tag":"ff","lang":"Fula","name":"Divyabharathi"},
  {"tag":"gaa","lang":"Ga","name":"Divyabharathi"},
  {"tag":"gag","lang":"Gagauz","name":"Divyabharathi"},
  {"tag":"gl","lang":"Galician","name":"Divyabharathi"},
  {"tag":"gan","lang":"Gan Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"lg","lang":"Ganda","name":"Divyabharathi"},
  {"tag":"gay","lang":"Gayo","name":"Divyabharathi"},
  {"tag":"gba","lang":"Gbaya","name":"Divyabharathi"},
  {"tag":"gez","lang":"Geez","name":"ዲቪያባራቲ"},
  {"tag":"ka","lang":"Georgian","name":"დივიაბჰარატი"},
  {"tag":"de","lang":"German","name":"Divyabharathi"},
  {"tag":"aln","lang":"Gheg Albanian","name":"Divyabharathi"},
  {"tag":"bbj","lang":"Ghomala","name":"Divyabharathi"},
  {"tag":"glk","lang":"Gilaki","name":"ديفيا بهاراتي"},
  {"tag":"gil","lang":"Gilbertese","name":"Divyabharathi"},
  {"tag":"gon","lang":"Gondi","name":"दिव्यभारती"},
  {"tag":"gor","lang":"Gorontalo","name":"Divyabharathi"},
  {"tag":"got","lang":"Gothic","name":"Divyabharathi"},
  {"tag":"grb","lang":"Grebo","name":"Divyabharathi"},
  {"tag":"el","lang":"Greek","name":"Ντίβια Μπάρατι"},
  {"tag":"gn","lang":"Guarani","name":"Divyabharathi"},
  {"tag":"gu","lang":"Gujarati","name":"દિવ્યભારતી"},
  {"tag":"guz","lang":"Gusii","name":"Divyabharathi"},
  {"tag":"gwi","lang":"Gwichʼin","name":"Divyabharathi"},
  {"tag":"hai","lang":"Haida","name":"Divyabharathi"},
  {"tag":"ht","lang":"Haitian Creole","name":"Divyabharathi"},
  {"tag":"hak","lang":"Hakka Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"hur","lang":"Halkomelem","name":"Divyabharathi"},
  {"tag":"bgc","lang":"Haryanvi","name":"दिव्यभारती"},
  {"tag":"ha","lang":"Hausa","name":"Divyabharathi"},
  {"tag":"haw","lang":"Hawaiian","name":"Divyabharathi"},
  {"tag":"he","lang":"Hebrew","name":"דיוויה בהארתי"},
  {"tag":"hz","lang":"Herero","name":"Divyabharathi"},
  {"tag":"hil","lang":"Hiligaynon","name":"Divyabharathi"},
  {"tag":"hi","lang":"Hindi","name":"दिव्यभारती"},
  {"tag":"ho","lang":"Hiri Motu","name":"Divyabharathi"},
  {"tag":"hit","lang":"Hittite","name":"Divyabharathi"},
  {"tag":"hmn","lang":"Hmong","name":"Divyabharathi"},
  {"tag":"hnj","lang":"Hmong Njua","name":"Divyabharathi"},
  {"tag":"hu","lang":"Hungarian","name":"Divyabharathi"},
  {"tag":"hup","lang":"Hupa","name":"Divyabharathi"},
  {"tag":"iba","lang":"Iban","name":"Divyabharathi"},
  {"tag":"ibb","lang":"Ibibio","name":"Divyabharathi"},
  {"tag":"is","lang":"Icelandic","name":"Divyabharathi"},
  {"tag":"io","lang":"Ido","name":"Divyabharathi"},
  {"tag":"ig","lang":"Igbo","name":"Divyabharathi"},
  {"tag":"ilo","lang":"Iloko","name":"Divyabharathi"},
  {"tag":"smn","lang":"Inari Sami","name":"Divyabharathi"},
  {"tag":"id","lang":"Indonesian","name":"Divyabharathi"},
  {"tag":"izh","lang":"Ingrian","name":"Divyabharathi"},
  {"tag":"inh","lang":"Ingush","name":"Дивьябхарати"},
  {"tag":"moe","lang":"Innu-aimun","name":"Divyabharathi"},
  {"tag":"ia","lang":"Interlingua","name":"Divyabharathi"},
  {"tag":"ie","lang":"Interlingue","name":"Divyabharathi"},
  {"tag":"iu","lang":"Inuktitut","name":"Divyabharathi"},
  {"tag":"ik","lang":"Inupiaq","name":"Divyabharathi"},
  {"tag":"ga","lang":"Irish","name":"Divyabharathi"},
  {"tag":"it","lang":"Italian","name":"Divyabharathi"},
  {"tag":"jam","lang":"Jamaican Creole English","name":"Divyabharathi"},
  {"tag":"ja","lang":"Japanese","name":"ディヴィヤバーラティ"},
  {"tag":"jv","lang":"Javanese","name":"Divyabharathi"},
  {"tag":"kaj","lang":"Jju","name":"Divyabharathi"},
  {"tag":"dyo","lang":"Jola-Fonyi","name":"Divyabharathi"},
  {"tag":"jrb","lang":"Judeo-Arabic","name":"דיוויה בהארתי"},
  {"tag":"jpr","lang":"Judeo-Persian","name":"דיוויה בהארתי"},
  {"tag":"jut","lang":"Jutish","name":"Divyabharathi"},
  {"tag":"kbd","lang":"Kabardian","name":"Дивьябхарати"},
  {"tag":"kea","lang":"Kabuverdianu","name":"Divyabharathi"},
  {"tag":"kab","lang":"Kabyle","name":"Divyabharathi"},
  {"tag":"kac","lang":"Kachin","name":"Divyabharathi"},
  {"tag":"kgp","lang":"Kaingang","name":"Divyabharathi"},
  {"tag":"kkj","lang":"Kako","name":"Divyabharathi"},
  {"tag":"kl","lang":"Kalaallisut","name":"Divyabharathi"},
  {"tag":"kln","lang":"Kalenjin","name":"Divyabharathi"},
  {"tag":"xal","lang":"Kalmyk","name":"Дивьябхарати"},
  {"tag":"kam","lang":"Kamba","name":"Divyabharathi"},
  {"tag":"kbl","lang":"Kanembu","name":"Divyabharathi"},
  {"tag":"xnr","lang":"Kangri","name":"दिव्यभारती"},
  {"tag":"kn","lang":"Kannada","name":"ದಿವ್ಯಭಾರತಿ"},
  {"tag":"kr","lang":"Kanuri","name":"Divyabharathi"},
  {"tag":"kaa","lang":"Kara-Kalpak","name":"Дивьябхарати"},
  {"tag":"krc","lang":"Karachay-Balkar","name":"Дивьябхарати"},
  {"tag":"krl","lang":"Karelian","name":"Divyabharathi"},
  {"tag":"ks","lang":"Kashmiri","name":"ديفيا بهاراتي"},
  {"tag":"csb","lang":"Kashubian","name":"Divyabharathi"},
  {"tag":"kaw","lang":"Kawi","name":"Divyabharathi"},
  {"tag":"kk","lang":"Kazakh","name":"Дивьябхарати"},
  {"tag":"ken","lang":"Kenyang","name":"Divyabharathi"},
  {"tag":"kha","lang":"Khasi","name":"Divyabharathi"},
  {"tag":"km","lang":"Khmer","name":"ឌីវ្យាភារតី"},
  {"tag":"kho","lang":"Khotanese","name":"Divyabharathi"},
  {"tag":"khw","lang":"Khowar","name":"ديفيا بهاراتي"},
  {"tag":"ki","lang":"Kikuyu","name":"Divyabharathi"},
  {"tag":"kmb","lang":"Kimbundu","name":"Divyabharathi"},
  {"tag":"krj","lang":"Kinaray-a","name":"Divyabharathi"},
  {"tag":"rw","lang":"Kinyarwanda","name":"Divyabharathi"},
  {"tag":"kiu","lang":"Kirmanjki","name":"Divyabharathi"},
  {"tag":"tlh","lang":"Klingon","name":"Divyabharathi"},
  {"tag":"bkm","lang":"Kom","name":"Divyabharathi"},
  {"tag":"kv","lang":"Komi","name":"Дивьябхарати"},
  {"tag":"koi","lang":"Komi-Permyak","name":"Дивьябхарати"},
  {"tag":"kg","lang":"Kongo","name":"Divyabharathi"},
  {"tag":"kok","lang":"Konkani","name":"दिव्यभारती"},
  {"tag":"ko","lang":"Korean","name":"디비야바라티"},
  {"tag":"kfo","lang":"Koro","name":"Divyabharathi"},
  {"tag":"kos","lang":"Kosraean","name":"Divyabharathi"},
  {"tag":"avk","lang":"Kotava","name":"Divyabharathi"},
  {"tag":"khq","lang":"Koyra Chiini","name":"Divyabharathi"},
  {"tag":"ses","lang":"Koyraboro Senni","name":"Divyabharathi"},
  {"tag":"kpe","lang":"Kpelle","name":"Divyabharathi"},
  {"tag":"kri","lang":"Krio","name":"Divyabharathi"},
  {"tag":"kj","lang":"Kuanyama","name":"Divyabharathi"},
  {"tag":"kum","lang":"Kumyk","name":"Дивьябхарати"},
  {"tag":"ku","lang":"Kurdish","name":"Divyabharathi"},
  {"tag":"kru","lang":"Kurukh","name":"दिव्यभारती"},
  {"tag":"kut","lang":"Kutenai","name":"Divyabharathi"},
  {"tag":"kxv","lang":"Kuvi","name":"Divyabharathi"},
  {"tag":"kwk","lang":"Kwakʼwala","name":"Divyabharathi"},
  {"tag":"nmg","lang":"Kwasio","name":"Divyabharathi"},
  {"tag":"ky","lang":"Kyrgyz","name":"Дивьябхарати"},
  {"tag":"quc","lang":"Kʼicheʼ","name":"Divyabharathi"},
  {"tag":"lad","lang":"Ladino","name":"דיוויה בהארתי"},
  {"tag":"lkt","lang":"Lakota","name":"Divyabharathi"},
  {"tag":"lam","lang":"Lamba","name":"Divyabharathi"},
  {"tag":"lag","lang":"Langi","name":"Divyabharathi"},
  {"tag":"lo","lang":"Lao","name":"ດິວຢາພາຣາຕີ"},
  {"tag":"ltg","lang":"Latgalian","name":"Divyabharathi"},
  {"tag":"la","lang":"Latin","name":"Divyabharathi"},
  {"tag":"lv","lang":"Latvian","name":"Divyabharathi"},
  {"tag":"lzz","lang":"Laz","name":"Divyabharathi"},
  {"tag":"lez","lang":"Lezghian","name":"Дивьябхарати"},
  {"tag":"lij","lang":"Ligurian","name":"Divyabharathi"},
  {"tag":"lil","lang":"Lillooet","name":"Divyabharathi"},
  {"tag":"li","lang":"Limburgish","name":"Divyabharathi"},
  {"tag":"ln","lang":"Lingala","name":"Divyabharathi"},
  {"tag":"lfn","lang":"Lingua Franca Nova","name":"Divyabharathi"},
  {"tag":"lzh","lang":"Literary Chinese","name":"迪維亞巴拉蒂"},
  {"tag":"lt","lang":"Lithuanian","name":"Divyabharathi"},
  {"tag":"liv","lang":"Livonian","name":"Divyabharathi"},
  {"tag":"jbo","lang":"Lojban","name":"Divyabharathi"},
  {"tag":"lmo","lang":"Lombard","name":"Divyabharathi"},
  {"tag":"lou","lang":"Louisiana Creole","name":"Divyabharathi"},
  {"tag":"nds","lang":"Low German","name":"Divyabharathi"},
  {"tag":"sli","lang":"Lower Silesian","name":"Divyabharathi"},
  {"tag":"dsb","lang":"Lower Sorbian","name":"Divyabharathi"},
  {"tag":"loz","lang":"Lozi","name":"Divyabharathi"},
  {"tag":"lu","lang":"Luba-Katanga","name":"Divyabharathi"},
  {"tag":"lua","lang":"Luba-Lulua","name":"Divyabharathi"},
  {"tag":"lui","lang":"Luiseno","name":"Divyabharathi"},
  {"tag":"smj","lang":"Lule Sami","name":"Divyabharathi"},
  {"tag":"lun","lang":"Lunda","name":"Divyabharathi"},
  {"tag":"luo","lang":"Luo","name":"Divyabharathi"},
  {"tag":"lb","lang":"Luxembourgish","name":"Divyabharathi"},
  {"tag":"luy","lang":"Luyia","name":"Divyabharathi"},
  {"tag":"mde","lang":"Maba","name":"ديفيا بهاراتي"},
  {"tag":"mk","lang":"Macedonian","name":"Дивьябхарати"},
  {"tag":"jmc","lang":"Machame","name":"Divyabharathi"},
  {"tag":"mad","lang":"Madurese","name":"Divyabharathi"},
  {"tag":"maf","lang":"Mafa","name":"Divyabharathi"},
  {"tag":"mag","lang":"Magahi","name":"दिव्यभारती"},
  {"tag":"vmf","lang":"Main-Franconian","name":"Divyabharathi"},
  {"tag":"mai","lang":"Maithili","name":"दिव्यभारती"},
  {"tag":"mak","lang":"Makasar","name":"Divyabharathi"},
  {"tag":"vmw","lang":"Makhuwa","name":"Divyabharathi"},
  {"tag":"mgh","lang":"Makhuwa-Meetto","name":"Divyabharathi"},
  {"tag":"kde","lang":"Makonde","name":"Divyabharathi"},
  {"tag":"mg","lang":"Malagasy","name":"Divyabharathi"},
  {"tag":"ms","lang":"Malay","name":"Divyabharathi"},
  {"tag":"ml","lang":"Malayalam","name":"ദിവ്യഭാരതി"},
  {"tag":"pqm","lang":"Maliseet-Passamaquoddy","name":"Divyabharathi"},
  {"tag":"mt","lang":"Maltese","name":"Divyabharathi"},
  {"tag":"mnc","lang":"Manchu","name":"Divyabharathi"},
  {"tag":"mdr","lang":"Mandar","name":"Divyabharathi"},
  {"tag":"man","lang":"Mandingo","name":"Divyabharathi"},
  {"tag":"mni","lang":"Manipuri","name":"দিব্যভারতী"},
  {"tag":"gv","lang":"Manx","name":"Divyabharathi"},
  {"tag":"mi","lang":"Māori","name":"Divyabharathi"},
  {"tag":"arn","lang":"Mapuche","name":"Divyabharathi"},
  {"tag":"mr","lang":"Marathi","name":"दिव्यभारती"},
  {"tag":"chm","lang":"Mari","name":"Дивьябхарати"},
  {"tag":"mh","lang":"Marshallese","name":"Divyabharathi"},
  {"tag":"mwr","lang":"Marwari","name":"दिव्यभारती"},
  {"tag":"mas","lang":"Masai","name":"Divyabharathi"},
  {"tag":"mzn","lang":"Mazanderani","name":"ديفيا بهاراتي"},
  {"tag":"byv","lang":"Medumba","name":"Divyabharathi"},
  {"tag":"men","lang":"Mende","name":"Divyabharathi"},
  {"tag":"mwv","lang":"Mentawai","name":"Divyabharathi"},
  {"tag":"mer","lang":"Meru","name":"Divyabharathi"},
  {"tag":"mgo","lang":"Metaʼ","name":"Divyabharathi"},
  {"tag":"mic","lang":"Mi'kmaw","name":"Divyabharathi"},
  {"tag":"crg","lang":"Michif","name":"Divyabharathi"},
  {"tag":"dum","lang":"Middle Dutch","name":"Divyabharathi"},
  {"tag":"enm","lang":"Middle English","name":"Divyabharathi"},
  {"tag":"frm","lang":"Middle French","name":"Divyabharathi"},
  {"tag":"gmh","lang":"Middle High German","name":"Divyabharathi"},
  {"tag":"mga","lang":"Middle Irish","name":"Divyabharathi"},
  {"tag":"nan","lang":"Min Nan Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"min","lang":"Minangkabau","name":"Divyabharathi"},
  {"tag":"xmf","lang":"Mingrelian","name":"დივიაბჰარატი"},
  {"tag":"mwl","lang":"Mirandese","name":"Divyabharathi"},
  {"tag":"lus","lang":"Mizo","name":"Divyabharathi"},
  {"tag":"moh","lang":"Mohawk","name":"Divyabharathi"},
  {"tag":"mdf","lang":"Moksha","name":"Дивьябхарати"},
  {"tag":"lol","lang":"Mongo","name":"Divyabharathi"},
  {"tag":"mn","lang":"Mongolian","name":"Дивьябхарати"},
  {"tag":"crm","lang":"Moose Cree","name":"Divyabharathi"},
  {"tag":"mfe","lang":"Morisyen","name":"Divyabharathi"},
  {"tag":"ary","lang":"Moroccan Arabic","name":"ديفيا بهاراتي"},
  {"tag":"mos","lang":"Mossi","name":"Divyabharathi"},
  {"tag":"mua","lang":"Mundang","name":"Divyabharathi"},
  {"tag":"mus","lang":"Muscogee","name":"Divyabharathi"},
  {"tag":"ttt","lang":"Muslim Tat","name":"Divyabharathi"},
  {"tag":"mye","lang":"Myene","name":"Divyabharathi"},
  {"tag":"nqo","lang":"N’Ko","name":"Divyabharathi"},
  {"tag":"ars","lang":"Najdi Arabic","name":"ديفيا بهاراتي"},
  {"tag":"naq","lang":"Nama","name":"Divyabharathi"},
  {"tag":"na","lang":"Nauru","name":"Divyabharathi"},
  {"tag":"nv","lang":"Navajo","name":"Divyabharathi"},
  {"tag":"ng","lang":"Ndonga","name":"Divyabharathi"},
  {"tag":"nap","lang":"Neapolitan","name":"Divyabharathi"},
  {"tag":"ne","lang":"Nepali","name":"दिव्यभारती"},
  {"tag":"new","lang":"Newari","name":"दिव्यभारती"},
  {"tag":"sba","lang":"Ngambay","name":"Divyabharathi"},
  {"tag":"nnh","lang":"Ngiemboon","name":"Divyabharathi"},
  {"tag":"jgo","lang":"Ngomba","name":"Divyabharathi"},
  {"tag":"yrl","lang":"Nheengatu","name":"Divyabharathi"},
  {"tag":"nia","lang":"Nias","name":"Divyabharathi"},
  {"tag":"pcm","lang":"Nigerian Pidgin","name":"Divyabharathi"},
  {"tag":"niu","lang":"Niuean","name":"Divyabharathi"},
  {"tag":"nog","lang":"Nogai","name":"Дивьябхарати"},
  {"tag":"nd","lang":"North Ndebele","name":"Divyabharathi"},
  {"tag":"crl","lang":"Northern East Cree","name":"Divyabharathi"},
  {"tag":"frr","lang":"Northern Frisian","name":"Divyabharathi"},
  {"tag":"lrc","lang":"Northern Luri","name":"ديفيا بهاراتي"},
  {"tag":"se","lang":"Northern Sami","name":"Divyabharathi"},
  {"tag":"nso","lang":"Northern Sotho","name":"Divyabharathi"},
  {"tag":"ttm","lang":"Northern Tutchone","name":"Divyabharathi"},
  {"tag":"ojb","lang":"Northwestern Ojibwa","name":"Divyabharathi"},
  {"tag":"no","lang":"Norwegian","name":"Divyabharathi"},
  {"tag":"nb","lang":"Norwegian Bokmål","name":"Divyabharathi"},
  {"tag":"nn","lang":"Norwegian Nynorsk","name":"Divyabharathi"},
  {"tag":"nov","lang":"Novial","name":"Divyabharathi"},
  {"tag":"nus","lang":"Nuer","name":"Divyabharathi"},
  {"tag":"nym","lang":"Nyamwezi","name":"Divyabharathi"},
  {"tag":"ny","lang":"Nyanja","name":"Divyabharathi"},
  {"tag":"nyn","lang":"Nyankole","name":"Divyabharathi"},
  {"tag":"tog","lang":"Nyasa Tonga","name":"Divyabharathi"},
  {"tag":"nyo","lang":"Nyoro","name":"Divyabharathi"},
  {"tag":"nzi","lang":"Nzima","name":"Divyabharathi"},
  {"tag":"ann","lang":"Obolo","name":"Divyabharathi"},
  {"tag":"oc","lang":"Occitan","name":"Divyabharathi"},
  {"tag":"or","lang":"Odia","name":"ଦିବ୍ୟଭାରତୀ"},
  {"tag":"ojs","lang":"Oji-Cree","name":"Divyabharathi"},
  {"tag":"oj","lang":"Ojibwa","name":"Divyabharathi"},
  {"tag":"oka","lang":"Okanagan","name":"Divyabharathi"},
  {"tag":"ang","lang":"Old English","name":"Divyabharathi"},
  {"tag":"fro","lang":"Old French","name":"Divyabharathi"},
  {"tag":"goh","lang":"Old High German","name":"Divyabharathi"},
  {"tag":"sga","lang":"Old Irish","name":"Divyabharathi"},
  {"tag":"non","lang":"Old Norse","name":"Divyabharathi"},
  {"tag":"peo","lang":"Old Persian","name":"Divyabharathi"},
  {"tag":"pro","lang":"Old Provençal","name":"Divyabharathi"},
  {"tag":"om","lang":"Oromo","name":"Divyabharathi"},
  {"tag":"osa","lang":"Osage","name":"Divyabharathi"},
  {"tag":"os","lang":"Ossetic","name":"Дивьябхарати"},
  {"tag":"ota","lang":"Ottoman Turkish","name":"ديفيا بهاراتي"},
  {"tag":"pal","lang":"Pahlavi","name":"Divyabharathi"},
  {"tag":"pfl","lang":"Palatine German","name":"Divyabharathi"},
  {"tag":"pau","lang":"Palauan","name":"Divyabharathi"},
  {"tag":"pi","lang":"Pali","name":"Divyabharathi"},
  {"tag":"pam","lang":"Pampanga","name":"Divyabharathi"},
  {"tag":"pag","lang":"Pangasinan","name":"Divyabharathi"},
  {"tag":"pap","lang":"Papiamento","name":"Divyabharathi"},
  {"tag":"ps","lang":"Pashto","name":"ديفيا بهاراتي"},
  {"tag":"pdc","lang":"Pennsylvania German","name":"Divyabharathi"},
  {"tag":"fa","lang":"Persian","name":"ديفيا بهاراتي"},
  {"tag":"phn","lang":"Phoenician","name":"Divyabharathi"},
  {"tag":"pcd","lang":"Picard","name":"Divyabharathi"},
  {"tag":"pms","lang":"Piedmontese","name":"Divyabharathi"},
  {"tag":"pis","lang":"Pijin","name":"Divyabharathi"},
  {"tag":"crk","lang":"Plains Cree","name":"Divyabharathi"},
  {"tag":"pdt","lang":"Plautdietsch","name":"Divyabharathi"},
  {"tag":"pon","lang":"Pohnpeian","name":"Divyabharathi"},
  {"tag":"pl","lang":"Polish","name":"Divyabharathi"},
  {"tag":"pnt","lang":"Pontic","name":"Ντίβια Μπάρατι"},
  {"tag":"pt","lang":"Portuguese","name":"Divyabharathi"},
  {"tag":"prg","lang":"Prussian","name":"Divyabharathi"},
  {"tag":"pa","lang":"Punjabi","name":"ਦਿਵਯਭਾਰਤੀ"},
  {"tag":"qu","lang":"Quechua","name":"Divyabharathi"},
  {"tag":"kek","lang":"Qʼeqchiʼ","name":"Divyabharathi"},
  {"tag":"raj","lang":"Rajasthani","name":"दिव्यभारती"},
  {"tag":"rap","lang":"Rapanui","name":"Divyabharathi"},
  {"tag":"rar","lang":"Rarotongan","name":"Divyabharathi"},
  {"tag":"rif","lang":"Riffian","name":"Divyabharathi"},
  {"tag":"rhg","lang":"Rohingya","name":"Divyabharathi"},
  {"tag":"rgn","lang":"Romagnol","name":"Divyabharathi"},
  {"tag":"ro","lang":"Romanian","name":"Divyabharathi"},
  {"tag":"rm","lang":"Romansh","name":"Divyabharathi"},
  {"tag":"rom","lang":"Romany","name":"Divyabharathi"},
  {"tag":"rof","lang":"Rombo","name":"Divyabharathi"},
  {"tag":"rtm","lang":"Rotuman","name":"Divyabharathi"},
  {"tag":"rug","lang":"Roviana","name":"Divyabharathi"},
  {"tag":"rn","lang":"Rundi","name":"Divyabharathi"},
  {"tag":"ru","lang":"Russian","name":"Дивьябхарати"},
  {"tag":"rue","lang":"Rusyn","name":"Дивьябхарати"},
  {"tag":"rwk","lang":"Rwa","name":"Divyabharathi"},
  {"tag":"lsm","lang":"Saamia","name":"Divyabharathi"},
  {"tag":"ssy","lang":"Saho","name":"Divyabharathi"},
  {"tag":"sam","lang":"Samaritan Aramaic","name":"Divyabharathi"},
  {"tag":"saq","lang":"Samburu","name":"Divyabharathi"},
  {"tag":"sm","lang":"Samoan","name":"Divyabharathi"},
  {"tag":"sgs","lang":"Samogitian","name":"Divyabharathi"},
  {"tag":"sad","lang":"Sandawe","name":"Divyabharathi"},
  {"tag":"sg","lang":"Sango","name":"Divyabharathi"},
  {"tag":"sbp","lang":"Sangu","name":"Divyabharathi"},
  {"tag":"sa","lang":"Sanskrit","name":"दिव्यभारती"},
  {"tag":"sat","lang":"Santali","name":"Divyabharathi"},
  {"tag":"sc","lang":"Sardinian","name":"Divyabharathi"},
  {"tag":"sas","lang":"Sasak","name":"Divyabharathi"},
  {"tag":"sdc","lang":"Sassarese Sardinian","name":"Divyabharathi"},
  {"tag":"stq","lang":"Saterland Frisian","name":"Divyabharathi"},
  {"tag":"sco","lang":"Scots","name":"Divyabharathi"},
  {"tag":"gd","lang":"Scottish Gaelic","name":"Divyabharathi"},
  {"tag":"sly","lang":"Selayar","name":"Divyabharathi"},
  {"tag":"sel","lang":"Selkup","name":"Дивьябхарати"},
  {"tag":"seh","lang":"Sena","name":"Divyabharathi"},
  {"tag":"see","lang":"Seneca","name":"Divyabharathi"},
  {"tag":"sr","lang":"Serbian","name":"Дивьябхарати"},
  {"tag":"srr","lang":"Serer","name":"Divyabharathi"},
  {"tag":"sei","lang":"Seri","name":"Divyabharathi"},
  {"tag":"crs","lang":"Seselwa Creole French","name":"Divyabharathi"},
  {"tag":"ksb","lang":"Shambala","name":"Divyabharathi"},
  {"tag":"shn","lang":"Shan","name":"ဒီဗျာဘာရတီ"},
  {"tag":"sn","lang":"Shona","name":"Divyabharathi"},
  {"tag":"ii","lang":"Sichuan Yi","name":"Divyabharathi"},
  {"tag":"scn","lang":"Sicilian","name":"Divyabharathi"},
  {"tag":"sid","lang":"Sidamo","name":"Divyabharathi"},
  {"tag":"bla","lang":"Siksiká","name":"Divyabharathi"},
  {"tag":"szl","lang":"Silesian","name":"Divyabharathi"},
  {"tag":"sd","lang":"Sindhi","name":"ديفيا بهاراتي"},
  {"tag":"si","lang":"Sinhala","name":"දිව්‍යභාරති"},
  {"tag":"sms","lang":"Skolt Sami","name":"Divyabharathi"},
  {"tag":"den","lang":"Slave","name":"Divyabharathi"},
  {"tag":"sk","lang":"Slovak","name":"Divyabharathi"},
  {"tag":"sl","lang":"Slovenian","name":"Divyabharathi"},
  {"tag":"xog","lang":"Soga","name":"Divyabharathi"},
  {"tag":"sog","lang":"Sogdien","name":"Divyabharathi"},
  {"tag":"so","lang":"Somali","name":"Divyabharathi"},
  {"tag":"snk","lang":"Soninke","name":"Divyabharathi"},
  {"tag":"saz","lang":"Sourashtra","name":"Divyabharathi"},
  {"tag":"nr","lang":"South Ndebele","name":"Divyabharathi"},
  {"tag":"alt","lang":"Southern Altai","name":"Дивьябхарати"},
  {"tag":"crj","lang":"Southern East Cree","name":"Divyabharathi"},
  {"tag":"hax","lang":"Southern Haida","name":"Divyabharathi"},
  {"tag":"sdh","lang":"Southern Kurdish","name":"ديفيا بهاراتي"},
  {"tag":"slh","lang":"Southern Lushootseed","name":"Divyabharathi"},
  {"tag":"sma","lang":"Southern Sami","name":"Divyabharathi"},
  {"tag":"st","lang":"Southern Sotho","name":"Divyabharathi"},
  {"tag":"tce","lang":"Southern Tutchone","name":"Divyabharathi"},
  {"tag":"es","lang":"Spanish","name":"Divyabharathi"},
  {"tag":"srn","lang":"Sranan Tongo","name":"Divyabharathi"},
  {"tag":"zgh","lang":"Standard Moroccan Tamazight","name":"Divyabharathi"},
  {"tag":"str","lang":"Straits Salish","name":"Divyabharathi"},
  {"tag":"suk","lang":"Sukuma","name":"Divyabharathi"},
  {"tag":"sux","lang":"Sumerian","name":"Divyabharathi"},
  {"tag":"su","lang":"Sundanese","name":"Divyabharathi"},
  {"tag":"sus","lang":"Susu","name":"Divyabharathi"},
  {"tag":"sw","lang":"Swahili","name":"Divyabharathi"},
  {"tag":"csw","lang":"Swampy Cree","name":"Divyabharathi"},
  {"tag":"ss","lang":"Swati","name":"Divyabharathi"},
  {"tag":"sv","lang":"Swedish","name":"Divyabharathi"},
  {"tag":"gsw","lang":"Swiss German","name":"Divyabharathi"},
  {"tag":"syr","lang":"Syriac","name":"Divyabharathi"},
  {"tag":"shi","lang":"Tachelhit","name":"Divyabharathi"},
  {"tag":"tgx","lang":"Tagish","name":"Divyabharathi"},
  {"tag":"ty","lang":"Tahitian","name":"Divyabharathi"},
  {"tag":"tht","lang":"Tahltan","name":"Divyabharathi"},
  {"tag":"blt","lang":"Tai Dam","name":"Divyabharathi"},
  {"tag":"dav","lang":"Taita","name":"Divyabharathi"},
  {"tag":"tg","lang":"Tajik","name":"Дивьябхарати"},
  {"tag":"tly","lang":"Talysh","name":"Divyabharathi"},
  {"tag":"tmh","lang":"Tamashek","name":"Divyabharathi"},
  {"tag":"ta","lang":"Tamil","name":"திவ்யபாரதி"},
  {"tag":"trv","lang":"Taroko","name":"Divyabharathi"},
  {"tag":"twq","lang":"Tasawaq","name":"Divyabharathi"},
  {"tag":"tt","lang":"Tatar","name":"Дивьябхарати"},
  {"tag":"te","lang":"Telugu","name":"దివ్యభారతి"},
  {"tag":"ter","lang":"Tereno","name":"Divyabharathi"},
  {"tag":"teo","lang":"Teso","name":"Divyabharathi"},
  {"tag":"tet","lang":"Tetum","name":"Divyabharathi"},
  {"tag":"th","lang":"Thai","name":"ทิวยาภารตี"},
  {"tag":"bo","lang":"Tibetan","name":"Divyabharathi"},
  {"tag":"tig","lang":"Tigre","name":"ዲቪያባራቲ"},
  {"tag":"ti","lang":"Tigrinya","name":"ዲቪያባራቲ"},
  {"tag":"tem","lang":"Timne","name":"Divyabharathi"},
  {"tag":"tiv","lang":"Tiv","name":"Divyabharathi"},
  {"tag":"tli","lang":"Tlingit","name":"Divyabharathi"},
  {"tag":"tpi","lang":"Tok Pisin","name":"Divyabharathi"},
  {"tag":"tkl","lang":"Tokelauan","name":"Divyabharathi"},
  {"tag":"tok","lang":"Toki Pona","name":"Divyabharathi"},
  {"tag":"to","lang":"Tongan","name":"Divyabharathi"},
  {"tag":"fit","lang":"Tornedalen Finnish","name":"Divyabharathi"},
  {"tag":"trw","lang":"Torwali","name":"ديفيا بهاراتي"},
  {"tag":"tkr","lang":"Tsakhur","name":"Divyabharathi"},
  {"tag":"tsd","lang":"Tsakonian","name":"Ντίβια Μπάρατι"},
  {"tag":"tsi","lang":"Tsimshian","name":"Divyabharathi"},
  {"tag":"ts","lang":"Tsonga","name":"Divyabharathi"},
  {"tag":"tn","lang":"Tswana","name":"Divyabharathi"},
  {"tag":"tcy","lang":"Tulu","name":"ದಿವ್ಯಭಾರತಿ"},
  {"tag":"tum","lang":"Tumbuka","name":"Divyabharathi"},
  {"tag":"aeb","lang":"Tunisian Arabic","name":"ديفيا بهاراتي"},
  {"tag":"tr","lang":"Turkish","name":"Divyabharathi"},
  {"tag":"tk","lang":"Turkmen","name":"Divyabharathi"},
  {"tag":"tru","lang":"Turoyo","name":"Divyabharathi"},
  {"tag":"tvl","lang":"Tuvalu","name":"Divyabharathi"},
  {"tag":"tyv","lang":"Tuvinian","name":"Дивьябхарати"},
  {"tag":"kcg","lang":"Tyap","name":"Divyabharathi"},
  {"tag":"udm","lang":"Udmurt","name":"Дивьябхарати"},
  {"tag":"uga","lang":"Ugaritic","name":"Divyabharathi"},
  {"tag":"uk","lang":"Ukrainian","name":"Дивьябхарати"},
  {"tag":"umb","lang":"Umbundu","name":"Divyabharathi"},
  {"tag":"hsb","lang":"Upper Sorbian","name":"Divyabharathi"},
  {"tag":"ur","lang":"Urdu","name":"دیویا بھارتی"},
  {"tag":"ug","lang":"Uyghur","name":"ديفيا بهاراتي"},
  {"tag":"uz","lang":"Uzbek","name":"Divyabharathi"},
  {"tag":"vai","lang":"Vai","name":"Divyabharathi"},
  {"tag":"ve","lang":"Venda","name":"Divyabharathi"},
  {"tag":"vec","lang":"Venetian","name":"Divyabharathi"},
  {"tag":"vep","lang":"Veps","name":"Divyabharathi"},
  {"tag":"vi","lang":"Vietnamese","name":"Divyabharathi"},
  {"tag":"vo","lang":"Volapük","name":"Divyabharathi"},
  {"tag":"vro","lang":"Võro","name":"Divyabharathi"},
  {"tag":"vot","lang":"Votic","name":"Divyabharathi"},
  {"tag":"vun","lang":"Vunjo","name":"Divyabharathi"},
  {"tag":"wa","lang":"Walloon","name":"Divyabharathi"},
  {"tag":"wae","lang":"Walser","name":"Divyabharathi"},
  {"tag":"war","lang":"Waray","name":"Divyabharathi"},
  {"tag":"wbp","lang":"Warlpiri","name":"Divyabharathi"},
  {"tag":"was","lang":"Washo","name":"Divyabharathi"},
  {"tag":"guc","lang":"Wayuu","name":"Divyabharathi"},
  {"tag":"cy","lang":"Welsh","name":"Divyabharathi"},
  {"tag":"vls","lang":"West Flemish","name":"Divyabharathi"},
  {"tag":"bgn","lang":"Western Balochi","name":"ديفيا بهاراتي"},
  {"tag":"ikt","lang":"Western Canadian Inuktitut","name":"Divyabharathi"},
  {"tag":"fy","lang":"Western Frisian","name":"Divyabharathi"},
  {"tag":"mrj","lang":"Western Mari","name":"Дивьябхарати"},
  {"tag":"ojw","lang":"Western Ojibwa","name":"Divyabharathi"},
  {"tag":"lah","lang":"Western Panjabi","name":"ديفيا بهاراتي"},
  {"tag":"wal","lang":"Wolaytta","name":"ዲቪያባራቲ"},
  {"tag":"wo","lang":"Wolof","name":"Divyabharathi"},
  {"tag":"wuu","lang":"Wu Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"xh","lang":"Xhosa","name":"Divyabharathi"},
  {"tag":"hsn","lang":"Xiang Chinese","name":"迪维亚巴拉蒂"},
  {"tag":"sah","lang":"Yakut","name":"Дивьябхарати"},
  {"tag":"yav","lang":"Yangben","name":"Divyabharathi"},
  {"tag":"yao","lang":"Yao","name":"Divyabharathi"},
  {"tag":"yap","lang":"Yapese","name":"Divyabharathi"},
  {"tag":"ybb","lang":"Yemba","name":"Divyabharathi"},
  {"tag":"yi","lang":"Yiddish","name":"דיוויה בהארתי"},
  {"tag":"yo","lang":"Yoruba","name":"Divyabharathi"},
  {"tag":"zap","lang":"Zapotec","name":"Divyabharathi"},
  {"tag":"dje","lang":"Zarma","name":"Divyabharathi"},
  {"tag":"zza","lang":"Zaza","name":"Divyabharathi"},
  {"tag":"zea","lang":"Zeelandic","name":"Divyabharathi"},
  {"tag":"zen","lang":"Zenaga","name":"Divyabharathi"},
  {"tag":"za","lang":"Zhuang","name":"Divyabharathi"},
  {"tag":"gbz","lang":"Zoroastrian Dari","name":"ديفيا بهاراتي"},
  {"tag":"zu","lang":"Zulu","name":"Divyabharathi"},
  {"tag":"zun","lang":"Zuni","name":"Divyabharathi"},
]
const title = 'Divyabharathi'
const alphabet = {
 A:'.-', B:'-...', C:'-.-.', D:'-..', E:'.', F:'..-.',
 G:'--.', H:'....', I:'..', J:'.---', K:'-.-', L:'.-..',
 M:'--', N:'-.', O:'---', P:'.--.', Q:'--.-', R:'.-.',
 S:'...', T:'-', U:'..-', V:'...-', W:'.--', X:'-..-',
 Y:'-.--', Z:'--..'
}
const morse = [...title.toUpperCase()].map(ch=>alphabet[ch]).join(' ')
const words = Array.from(new Map(catalog.map(row=>[row.name,[row.lang,row.name]])).values())
words.push(['Morse',morse])
const $=id=>document.getElementById(id), ctx=$('scene').getContext('2d');
const {sin,cos,PI}=Math;
let seed=173;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
// Cache colored text strips so each frame only transforms sprites.
const palettes={
 Rose:['#ffafc6','#f875a4','#f24876','#691234'],
 Lotus:['#ffb8df','#fff2f6','#f96fb5','#982267'],
 Jasmine:['#fffde6','#fffbef','#dedcf6','#9a99c9'],
 Sunflower:['#ffdc56','#ffb416','#ff8b08','#b9490a'],
 Daisy:['#fff4fb','#fffefa','#d7e7ff','#ab9bcc'],
 Tulip:['#ff956f','#ff5d46','#d91840','#7f1232'],
 Lily:['#e5beff','#d495f5','#9e53db','#6f248d']
}
const selector=$('flower')
let choice='Rose'
let strips
const points=[]
function buildFlower(kind){
 choice=kind
 seed=173
 points.length=0
 const inks=[...palettes[kind],'#72efb6','#38ad89','#ffd35d','#7d3e19']
 document.documentElement.style.setProperty('--accent',inks[0])
 $('scene').setAttribute('aria-label',kind+' made from the name Divyabharathi')
strips=inks.map(color=>words.map(([,str])=>{
 const c=document.createElement('canvas'),g=c.getContext('2d');
 g.font='28px Georgia';c.width=Math.ceil(g.measureText(str).width)+10;c.height=48;
 g.font='28px Georgia';g.fillStyle=color;g.textBaseline='middle';g.textAlign="center";g.fillText(str,c.width/2,24);return c
}));
for(let i=0;i<22186;i++){
 let green=i>=18700,u=green?rand():1-(1-rand())**1.45,v=rand()*2-1,k=i%27,a=k*2.4,r=k/27;
 let x,y,z,bx,by,bz,angle,tint;
 if(!green){
 if(kind==='Rose'){
 // Each petal fans outward from the calyx and curls at its rim.
 let theta=a+v*(.46+.35*(1-r))+.56*u;
 let radius=(.16+.86*r)*u**.68*(1-.22*v*v);
 x=radius*cos(theta);z=radius*sin(theta);
 y=u*(.74-.57*r)-.26*u**5*(r+.15)+.12*sin(PI*u)-.11*v*v*u+.035*sin(8*v+k)*u**4;
 let bud=(.13+.32*r)*sin(2.68*u)**.7;
 bx=bud*cos(theta);bz=bud*sin(theta);by=1.19*u-.13*v*v*u;
 angle=.45*v+.3*sin(theta);tint=u>.91?0:u>.72?1:u>.43?2:3;
 }else{
   // Sample each corolla in radial and lateral coordinates.
   
   const n={Lotus:8,Jasmine:5,Sunflower:32,Daisy:18,Tulip:3,Lily:6}[kind]
   const ring=kind==='Lotus'?Math.floor(i/n)%3:kind==='Tulip'?Math.floor(i/n)%2:0
   const phi=2*PI*(i%n+ring*.5)/n
   const t=rand(),edge=sin(PI*t),side=v*edge
   let length=t,width=.2*side,height=0
   const center=i<(kind==='Sunflower'?5500:kind==='Daisy'?1800:kind==='Tulip'?0:850)
   if(kind==='Lotus'){
     length=t*(1-.23*ring)
     width=v*(.245-ring*.03)*edge**.85
     height=t*(.24+ring*.24)+.1*v*v*edge-.12*edge
     tint=t>.87?2:t>.61?0:t>.27?1:3
   }else if(kind==='Tulip'){
     length=(.57-.13*ring)*sin(1.88*t)+.09*t
     width=.45*v*sin(2.4*t)
     height=1.02*t-.18*v*v*t+.05*sin(phi)*t
     tint=t>.9?0:t>.6?1:t>.27?2:3
   }else if(kind==='Lily'){
     width=.18*v*edge**.72
     height=.5*sin(t*2.94)+.1*v*v*edge-.2*t**5
     tint=Math.abs(v)<.12||t>.86?0:t>.6?1:t>.25?2:3
   }else if(kind==='Jasmine'){
     length=.045+.91*t
     width=.29*v*edge**.62+.21*t*t
     height=.13*edge+.09*t*v
     tint=t>.72?0:t>.34?1:2
   }else{
     const sun=kind==='Sunflower'
     length=(sun?.32:.13)+t*(sun?.68:.84)
     width=(sun?.075:.107)*v*edge**(sun?.9:.47)
     height=.12*edge+.045*cos(phi*7)*t
     tint=t>.68?0:t>.33?1:2
   }
   x=length*cos(phi)-width*sin(phi)
   z=length*sin(phi)+width*cos(phi)
   y=height
   angle=phi
   if(center){
     const rho=Math.sqrt(rand())
     const rad=rho*(kind==='Sunflower'?.35:kind==='Daisy'?.19:.12)
     x=rad*cos(a);z=rad*sin(a);y=.12+.12*(1-rho*rho)
     tint=kind==='Sunflower'&&rand()>.14?7:6
   }
   const bud=.36*sin(2.86*t)
   bx=bud*cos(phi+v*PI/n);bz=bud*sin(phi+v*PI/n);by=t*1.05
 }
 }else{
 if(i<19900){x=.035*cos(i)+.08*sin(4*u);y=-1.7*u;z=.035*sin(i);angle=1.48}
 else{let side=i%2?1:-1;x=side*.91*u;y=-.83+.38*u+.14*sin(PI*u)+.17*v*sin(PI*u)-(side<0?.36:0);z=.22*u+.08*v*v;angle=-side*(.38+.32*v)}
 bx=x;by=y;bz=z;tint=rand()<.45?4:5
 }
 points.push({x,y,z,bx,by,bz,angle,img:strips[tint][i%words.length],sx:rand()*1600-800,sy:rand()*1400-700,delay:rand(),size:green?.102:.092})
}
for(let i=points.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[points[i],points[j]]=[points[j],points[i]]}

}
buildFlower(choice)
const canvas=$('scene');
const stars=Array.from({length:190},()=>[rand(),rand(),rand()]);
const layers=Array.from({length:48},()=>[]);
function ease(t){
  t=Math.max(0,Math.min(1,t));
  return t*t*(3-2*t);
}

// These exact functions are displayed alongside the output.
function gather(t) {
  const progress = ease(t / 2);
  const spread = 1 - progress;
  const turn = t * 0.32;
  return draw(spread, 0, turn, 1);
}

function blossom(t) {
  const bloom = ease((t - 2) / 4);
  const turn = t * 0.32;
  const zoom = 1 + bloom * 0.22;
  return draw(0, bloom, turn, zoom);
}

function orbit(t) {
  const turn = t * 0.32;
  const arc = (t - 6) / 7;
  const lift = Math.sin(arc * Math.PI);
  const zoom = 1.22 + lift * 0.55;
  return draw(0, 1, turn, zoom);
}

// Project points into depth bins, painting the farthest names first.
function draw(spread,bloom,turn,zoom){
 const W=canvas.width,H=canvas.height;
 const mobile=canvas.clientWidth<=760||innerWidth<=innerHeight;
 const scale=Math.min(W*(mobile?.38:.195),H*(mobile?.178:.273))*zoom*(choice==="Tulip"?.79:1);
 const tilt=.08+({Rose:.46,Lotus:.55,Jasmine:1.15,Sunflower:1.16,Daisy:1.12,Tulip:.22,Lily:.88}[choice])*bloom+(zoom-1.22)*.45*bloom;
 const ca=cos(turn),sa=sin(turn),ct=cos(tilt),st=sin(tilt);
 const center=H*(mobile?.625:.50);
 ctx.setTransform(1,0,0,1,0,0);
 ctx.clearRect(0,0,W,H);
 ctx.fillStyle='#ffcee1';
 for(const [x,y,r] of stars){
   ctx.globalAlpha=.15+.5*r;
   ctx.fillRect(x*W,(y*H+time*r*3)%H,1+r*2,1+r*2);
 }
 for(const layer of layers) layer.length=0;
 const count=Math.round(points.length*(1-.986*spread));
 for(let i=0;i<count;i++){
   const p=points[i],q=Math.min(1,spread*(.5+p.delay));
   const x=p.bx+(p.x-p.bx)*bloom;
   const y=p.by+(p.y-p.by)*bloom;
   const z=p.bz+(p.z-p.bz)*bloom;
   const d=z*ca+x*sa;
   const stem=p.by<0;
   const pitch=stem?Math.min(.52,tilt):tilt;
   p.X=W*(mobile?.50:.635)+scale*(x*ca-z*sa)+q*p.sx*W/2050;
   p.Y=center+scale*(d*sin(pitch)-y*cos(pitch))+q*p.sy*H/1250;
   p.w=p.size*scale+q*q*(.065+.09*p.delay)*Math.min(W,H);
   p.angleNow=(1-q)*(p.angle+(p.by>0?(choice==='Rose'?.35*sin(turn+p.x*5):turn):0));
   p.opacity=Math.min(.94,.51+.15*d+.4*q);
   if(p.X<-p.w||p.X>W+p.w||p.Y<-p.w||p.Y>H+p.w) continue;
   layers[Math.max(0,Math.min(47,24+Math.floor(20*(stem&&p.by>-.6?-1:d*ct+y*st))))].push(p);
 }
 for(const layer of layers) for(const p of layer){
   const c=cos(p.angleNow),s=sin(p.angleNow);
   ctx.globalAlpha=p.opacity;
   ctx.setTransform(c,s,-s,c,p.X,p.Y);
   const h=p.w*48/p.img.width;
   ctx.drawImage(p.img,-p.w/2,-h/2,p.w,h);
 }
 return {count,bloom,zoom};
}



// The rose contracts, then each name travels out on a different ray.
// A second set of particles lands on the actual outlines of the title.
const duration=24
const playbackRate=0.75
const trigger=14
const signal=$('signal')
const heading=document.querySelector('.title')
const scene=canvas.parentElement
const editor=$('lines')
const fragments=[]
let targets=[]
let time=0
let last=0
let previousLine=-1
let previousSize=-1
let active=''
let start=null
const source=roseNova.toString().split('\n')
source.push('roseNova()')
signal.textContent=morse

function makeFragments(){
  for(let i=0;i<4700;i++){
    const angle=rand()*2*PI
    const speed=.08+Math.pow(rand(),1.6)*1.2
    fragments.push({
      dx:cos(angle)*speed,
      dy:sin(angle)*speed,
      spin:rand()-.5,
      delay:rand()*.38,
      offset:rand(),
      color:['#ffeff1','#ffa6ca','#ffd099','#ff508f'][i%4],
      strip:strips[i%3][i%words.length]
    })
  }
}

function lettering(){
  const mask=document.createElement('canvas')
  mask.width=1500
  mask.height=280
  const pen=mask.getContext('2d',{willReadFrequently:true})
  pen.font='italic bold 190px Georgia,serif'
  const width=pen.measureText(title).width
  pen.textAlign='center'
  pen.textBaseline='middle'
  pen.fillText(title,750,140)
  const pixels=pen.getImageData(0,0,1500,280).data
  const samples=[]
  for(let y=0;y<280;y+=2){
    for(let x=0;x<1500;x+=2){
      if(pixels[(1500*y+x)*4+3]>130){
        samples.push([(x-750)/width,(y-140)/width])
      }
    }
  }
  targets=fragments.map(()=>samples[Math.floor(rand()*samples.length)]||[0,0])
}

function resetBrush(){
  ctx.setTransform(1,0,0,1,0,0)
  ctx.globalAlpha=1
  ctx.globalCompositeOperation='source-over'
}

function glow(x,y,r,power){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,'#fff4dc')
  gradient.addColorStop(.13,'#ffb7bc')
  gradient.addColorStop(.36,'#ff397c88')
  gradient.addColorStop(1,'#f0388500')
  ctx.globalAlpha=power
  ctx.fillStyle=gradient
  ctx.fillRect(x-r,y-r,r*2,r*2)
}

function collapse(t){
  const amount=ease(t-13)
  const W=canvas.width
  const H=canvas.height
  const mobile=canvas.clientWidth<=760||innerWidth<=innerHeight
  const offsetX=mobile?0:W*.135
  const offsetY=mobile?H*.125:0
  const state=draw(0,1,t*.32,1.22*(1-.98*amount))
  resetBrush()
  const x=W/2+offsetX
  const y=H/2+offsetY
  glow(x,y,Math.min(W,H)*.19,amount)
  return state
}

function space(W,H,t){
  resetBrush()
  ctx.clearRect(0,0,W,H)
  ctx.fillStyle='#ffe6d8'
  for(const [x,y,r] of stars){
    ctx.globalAlpha=.22+r*.42
    ctx.fillRect(x*W,y*H,1+r,1+r)
  }
  ctx.globalCompositeOperation='lighter'
}

function wave(cx,cy,unit,age){
  if(age<0||age>1.65)return
  const strength=1-age/1.65
  const radius=unit*(.01+1.3*Math.pow(age,.8))
  ctx.globalAlpha=strength*.72
  ctx.strokeStyle='#ffc2bb'
  ctx.lineWidth=1+strength*2
  ctx.beginPath()
  ctx.arc(cx,cy,radius,0,PI*2)
  ctx.stroke()
}

function bigBang(t){
  const W=canvas.width
  const H=canvas.height
  const unit=Math.min(W,H)
  const mobile=canvas.clientWidth<=760||innerWidth<=innerHeight
  const cx=W*(mobile?.5:.635)
  const cy=H*(mobile?.625:.5)
  const size=Math.min(W*.84,H*3.15)
  const fade=1-ease((t-9.1)/.9)
  space(W,H,t)
  glow(cx,cy,unit*(.25+Math.min(1,t)),Math.exp(-3*t))
  wave(cx,cy,unit,t)
  wave(cx,cy,unit,t-.18)
  for(let i=0;i<fragments.length;i++){
    const p=fragments[i]
    const age=Math.max(0,t-p.delay)
    const distance=unit*1.4*(1-Math.exp(-age*1.9))
    const drift=1+.09*age
    const px=cx+p.dx*distance*drift
    const py=cy+p.dy*distance*drift
    const join=ease((age-1.4-p.offset*.6)/2.35)
    const [tx,ty]=targets[i]
    const x=px+(W/2+tx*size-px)*join
    const y=py+(H*.47+ty*size-py)*join
    if(i%11===0 && age<2.6){
      const w=unit*(.04+.12*p.offset)
      const h=w*48/p.strip.width
      ctx.globalAlpha=.9*(1-ease((age-1.3)/1.3))
      ctx.drawImage(p.strip,px-w/2,py-h/2,w,h)
    }
    if(age<.85 && i%4===0){
      ctx.globalAlpha=.64*(1-age/.85)
      ctx.strokeStyle=p.color
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x-p.dx*distance*.16,y-p.dy*distance*.16)
      ctx.stroke()
    }
    const r=Math.max(1,unit*.003)*(1.65-p.offset)
    ctx.fillStyle=p.color
    ctx.globalAlpha=fade*(.52+.4*sin(i+t*3))*(1-.74*join)
    ctx.fillRect(x,y,r,r)
  }
  resetBrush()
  const reveal=ease((t-3.75)/1.15)*fade
  if(reveal>0){
    ctx.font='italic bold 190px Georgia,serif'
    const scale=size/ctx.measureText(title).width
    ctx.translate(W/2,H*.47)
    ctx.scale(scale,scale)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.globalAlpha=reveal
    ctx.fillStyle='#fff0dc'
    ctx.shadowColor='#ff5089'
    ctx.shadowBlur=unit*.037
    ctx.fillText(title,0,0)
    ctx.shadowBlur=0
  }
  resetBrush()
  return {count:points.length}
}

function choose(t){
  if(t<2)return gather
  if(t<6)return blossom
  if(t<13)return orbit
  if(t<14)return collapse
  return bigBang
}

// Stream the executable source in order. The header tracks the actual
// current function, independently of the scrolling source position.
function highlight(line){
  const safe=line.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return safe.replace(/(\/\/.*$)|("[^"]*"|'[^']*')|\b(function|let|const|return|if|for|new|of)\b|(\d+(?:\.\d+)?)/g,
    (s,comment,string,key)=>{
      const tag=comment?'u':string?'mark':key?'em':'b'
      return '<'+tag+'>'+s+'</'+tag+'>'
    })
}
const formatted=source.map(highlight)

function scrollCode(t,fn){
  const offset=Math.min(source.length-.001,t/duration*source.length)
  const row=Math.floor(offset)
  const chars=Math.ceil((offset-row)*source[row].length)
  if(active!==fn.name){
    active=fn.name
    $('file').textContent=active+'(t)'
  }
  if(row===previousLine && chars===previousSize)return
  previousLine=row
  previousSize=chars
  const lines=[]
  for(let i=Math.max(0,row-17);i<=row;i++){
    const code=i===row?highlight(source[i].slice(0,chars)):formatted[i]
    lines.push('<pre><span>'+(i+1)+'</span>'+code+'</pre>')
  }
  editor.innerHTML=lines.join('')
}

function render(){
  const fn=choose(time)
  const state=fn(time>=trigger?time-trigger:time)
  const count=state.count.toLocaleString('en-US')
  if($('total').textContent!==count)$('total').textContent=count
  heading.style.opacity=1-ease((time-12.5)/1.3)
  signal.style.opacity=Math.max(
    ease((time-2)/.7)*(1-ease((time-12)/.8)),
    ease((time-18)/.9)*(1-ease((time-23)/.9))
  )
  signal.classList.toggle('final',time>=14)
  scrollCode(time,fn)
}

function resize(){
  const ratio=Math.min(devicePixelRatio||1,1.6)
  canvas.width=Math.round(canvas.clientWidth*ratio)
  canvas.height=Math.round(canvas.clientHeight*ratio)
  render()
}


let paused=false
const control=$('pause')
const reader=$('editor')
function togglePlayback(){
  paused=!paused
  control.textContent=paused?'▶ Resume':'Ⅱ Pause'
  reader.classList.toggle('reading',paused)
  if(paused){
    editor.innerHTML=formatted.slice(0,previousLine+1).map((line,i)=>
      '<pre><span>'+(i+1)+'</span>'+line+'</pre>').join('')
    reader.scrollTop=reader.scrollHeight
  }else{
    reader.scrollTop=0
    start=null
    previousLine=-1
    render()
  }
}
control.onclick=togglePlayback
canvas.onclick=togglePlayback
document.addEventListener('keydown',event=>{
  if(event.code==='Space'&&!event.repeat&&!event.target.closest('button,select,input,textarea')){
    event.preventDefault()
    togglePlayback()
  }
})
function animate(now){
  if(paused){requestAnimationFrame(animate);return}

  if(start===null)start=now-time*1000/playbackRate
  if(now-last>=24){
    time=((now-start)*playbackRate/1000)%duration
    last=now
    render()
  }
  requestAnimationFrame(animate)
}

selector.onchange=()=>{
  if(paused)togglePlayback()
  buildFlower(selector.value)
  fragments.length=0
  makeFragments()
  start=null
  time=0
  render()
}
makeFragments()
lettering()
resize()
new ResizeObserver(resize).observe(canvas)
requestAnimationFrame(animate)
}
roseNova()
