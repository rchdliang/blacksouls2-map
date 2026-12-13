const atlasData = {
"places": {
"1": {"name":"坠落之间","icon":"stairs","info":"从底部沿台阶往上爬。出口在上层偏右，初来沿阶梯绕行。","scenes":[1]},
"51": {"name":"兔子洞","icon":"rabbit","info":"沿途可找到上方的小门、通向大房间的门，以及柴郡猫旁的红门。","scenes":[51]},
"53": {"name":"兔子洞·红门内","icon":"gate","info":"红门后的洞穴。往右上找篝火，往左上经胸像走廊坐升降机。","scenes":[53,132]},
"52": {"name":"斩首介绍所","icon":"gate","info":"兔子洞与市街之间的通道。上下两端各有一个出口。","scenes":[52]},
"5": {"name":"路德维希市街","icon":"town","info":"从北区下楼进入西区。以第一个十字路口为准，左转找医院，向下进下水道。过桥后可以绕到东区。","scenes":[5,2,166]},
"4": {"name":"娼馆街","icon":"town","info":"市街东区。中段往上去公园，往下回下水道，右侧小路通坦尼尔桥。","scenes":[4,3,59]},
"12": {"name":"精神病栋","icon":"cross","info":"左上的白色医院。大厅右门通病房。到一楼先去下方房间开机关，再找右上通道。","scenes":[12,66,68,69,67,85,22,50,176]},
"85": {"name":"隔离房间","icon":"cross","info":"精神病栋四楼，钝色大鹫伊迪丝所在处。由四楼平台中央的宽楼梯上行进门，再沿隔离房间向北走到雾门。","scenes":[85]},
"6": {"name":"雾之公园","icon":"tree","info":"从南门进公园后沿街灯走。踏入红色格子会回到南侧篝火正北两格。图上左右两端的 A 是同一处通道，走出一侧就从另一侧出现。入口左边的长椅可找柴郡猫拿戒指，需先在兔子洞和她交谈。","scenes":[6]},
"56": {"name":"下水道","icon":"stairs","info":"西区入口在北端，娼馆街接中段右侧，鱼市场在最底部。几段平台只能向下跳。","scenes":[56]},
"58": {"name":"道奇森桥","icon":"bridge","info":"横跨市街西侧的大桥。向左去墓地，向右回市街。","scenes":[58]},
"130": {"name":"坦尼尔桥","icon":"bridge","info":"从娼馆街上桥。桥端左右两条路的落脚点不同，走左侧会落到下水道隐藏平台。","scenes":[130,131]},
"47": {"name":"熏烟之森","icon":"tree","info":"东西两端各有一部升降机。西端上接兔子洞，东端下接鱼市场。","scenes":[47,126,127,128,182,311,133]},
"8": {"name":"路德维希市街上层","icon":"town","info":"从公园北面进入。通学院的路在左上方，右上方的荒废娼馆内有篝火。","scenes":[8,153]},
"9": {"name":"牛津学院","icon":"college","info":"从市街上层来到学院大门前。右下的小门通往河岸升降机，通茶会的路要进教学楼。","scenes":[9,155,154,149,150]},
"17": {"name":"月面","icon":"moon","info":"从学院建筑背后的望远镜进入。沿月面向前推进后回到学院。","scenes":[17]},
"156": {"name":"永不终焉的茶会","icon":"cup","info":"茶桌南面回学院学寮长室，茶桌后方的北门通时计塔。","scenes":[156]},
"24": {"name":"病态的时计塔","icon":"tower","info":"从茶会上方进入。穿齿轮区、经篝火上塔。塔外透明栈道的落点远在茶会。","scenes":[24,157,158,159,160]},
"43": {"name":"贾布加布之巢","icon":"bird","info":"时计塔顶的房间。从南门返回塔顶通道。","scenes":[43]},
"33": {"name":"利德尔墓地","icon":"grave","info":"从道奇森桥到达墓地右下方。北边有两个出口，中间的门进圣堂，左上角通庭园。","scenes":[33,184]},
"34": {"name":"里彭大圣堂","icon":"church","info":"进门后沿中殿向上。高处不要随便往下走，右边书架有两段不用戒指的下跳。","scenes":[34,61,62]},
"35": {"name":"心脏的庭园","icon":"flower","info":"南边连墓地，左上角通往红城正门，东北出口通往庭园支路。初访须绕行迷宫到中段拉下拉杆，开启南侧篝火区正北的捷径通道。","scenes":[35,104]},
"36": {"name":"红城弗里塞尔","icon":"castle","info":"从正门进入大厅，上二楼往右找槌球场。女王之间在柱间过道之后；到达石像鬼走廊后可由南口回大厅北端拉杆，接通大厅中央直达石像鬼走廊的捷径桥。","scenes":[36,135,148,134,142,143,144,145,147,183,138]},
"137": {"name":"女王之间","icon":"crown","info":"红城深处的房间。来路穿过槌球场和石像鬼走廊。","scenes":[137]},
"37": {"name":"血泪之池","icon":"drop","info":"墓地入口在下层右侧，森林出口在上层右侧。血瀑布可以向下落，上行要绕拷问室。","scenes":[37,65,63]},
"63": {"name":"拷问室","icon":"stairs","info":"连接血池两层的室内通道。下方出口回低处，右上出口回高处。","scenes":[63,16]},
"38": {"name":"胞子之森","icon":"tree","info":"篝火所在的中央林地。西边经老骑士通公爵宅，东北进入分岔林道。","scenes":[38,71,87,88,89,90,72,18]},
"39": {"name":"茸村","icon":"mushroom","info":"从分岔林道右上方进村。回森林走村南。绕行村子西侧到上方 (39, 28) 调查蘑菇机关，可清除挡路障碍打通篝火区直接北上的捷径。","scenes":[39,40]},
"74": {"name":"芋虫的居所","icon":"mushroom","info":"从分岔林道左上进入四个外观相同的十字路口。走对四次才会来到这里。","scenes":[74]},
"41": {"name":"公爵夫人之馆","icon":"house","info":"从老骑士所在的林地北侧入宅。宅邸左翼通地下室，深处另有通往晚餐会的路。","scenes":[41,75,76,77,81,19,78,79,80,200]},
"82": {"name":"无限食物·食道","icon":"drop","info":"在公爵宅地下室进入。食道中段可沿梯子下行，旁侧红格为须戴柴郡猫戒指的落差。胃袋内有篝火与拉杆（可打通篝火东侧捷径桥），经肠内到食殖器官后从西北口穿回食道一次，可开通食道左下直达食殖器官的捷径。","scenes":[82,42,83,84,115,116]},
"44": {"name":"无名之森","icon":"tree","info":"入口藏在血泪之池深处的镜子里。穿过森林后，从大场景左下角前往废站；林地西侧 (120, 41) 可砍倒木头搭起连通篝火区的独木桥捷径。","scenes":[44,161,162]},
"45": {"name":"汉诺威废站","icon":"train","info":"废站东口回森林。列车通往夜鬼之崖，再由夜鬼带入库因兰德。","scenes":[45]},
"57": {"name":"库因兰德","icon":"castle","info":"抵达后由入口向上进入街区，城堡在街区北端。","scenes":[57,177,169,260,274,275,276,277,279]},
"165": {"name":"女王城堡","icon":"crown","info":"库因兰德北端的城堡。内部东北角另有通往混沌迷宫入口的连接。","scenes":[165,167,168,170,60,173,174]},
"101": {"name":"图书室之梦","icon":"book","info":"通过篝火往返的据点。左下方的地下通道通往地下牢。","scenes":[101,48,100,171,172,175,121,181,198,215,49,178,273,194,179,193]},
"202": {"name":"混沌迷宫入口","icon":"gate","info":"梦境地下牢与女王城堡都连到入口大厅。迷宫内部按深度生成。","scenes":[202,271,408]},
"25": {"name":"比林斯门鱼市场","icon":"fish","info":"从西侧小屋进主街。北侧房间连冷冻室，往东是港口，右下通森林升降机。","scenes":[86,25,91,92,93,94]},
"30": {"name":"屠宰场","icon":"house","info":"冷冻室接到屠宰场西北角。从第一间向下进入篝火房，往右下走能到通向河岸的出口。","scenes":[30,95,105,102,103,96,106]},
"31": {"name":"卡罗尔川","icon":"wave","info":"向北换一张图，可找到学院升降机与雪园的小船。老羊的店从本区河边搭船去。","scenes":[31,107,108,109,146,180,261]},
"32": {"name":"老羊的店","icon":"house","info":"卡罗尔川上的水路支线。返程在店外同一条船上。","scenes":[32,111]},
"26": {"name":"叹息的海边","icon":"wave","info":"南端接港口，北端是餐厅。去腐死海要从海边中段左侧下潜。","scenes":[26,113,201,252]},
"27": {"name":"海龟餐厅","icon":"house","info":"位于海边最北端的建筑内。南门原路回海边。","scenes":[27]},
"28": {"name":"牡蛎的腐死海","icon":"shell","info":"从海边潜入后向左穿过海底。辨认大王乌贼所在的岔路，再向西找海象的住所。","scenes":[28,117,118,123,124,119,120,122,140]},
"125": {"name":"海象的住所","icon":"house","info":"住所南边通回腐死海，左侧的出口通往下潜升降机。","scenes":[125]},
"11": {"name":"船之墓场","icon":"ship","info":"升降机停在船群右侧。往左穿过客船再返回外侧甲板，可到幽冥号。","scenes":[11,114,13]},
"112": {"name":"凄惨的旅宿","icon":"house","info":"藏在客船亚特兰蒂斯内部，从船内北侧的门进入。","scenes":[112,199]},
"14": {"name":"幽冥号","icon":"ship","info":"从船之墓场西边登船。穿过船内，到下层南端进入深海。","scenes":[14,15]},
"139": {"name":"深海","icon":"wave","info":"从幽冥号下层抵达右上角，回船也要从这边上去。","scenes":[139,141,196,197]},
"304": {"name":"秘密的雪园","icon":"flower","info":"乘卡罗尔川北岸的小船抵达。雪园北端的门通往克里米亚看护墓地。","scenes":[304]},
"310": {"name":"克里米亚看护墓地","icon":"cross","info":"先从病房左下进入大厅。开动电梯、探索病层后，再由大厅北边的通道离开。","scenes":[310,312,316,319,320,321,328,329,313,314,317,318,322,323,324,325,326,327,358]},
"348": {"name":"远隔的牢狱","icon":"gate","info":"从看护墓地的升降机抵达。往右后从下方出门即到雪道。","scenes":[348]},
"331": {"name":"冷寂的雪道","icon":"snow","info":"从牢狱出来后的篝火在这里。向右沿雪道走到海滨。","scenes":[331]},
"332": {"name":"白之海滨","icon":"wave","info":"这是一段东西向海岸。向右到雪崩之森，向左回雪道。","scenes":[332]},
"333": {"name":"雪崩之森","icon":"tree","info":"雪地线路的分岔口。北通狮子之砦，南通独角兽之森，两条路线在无风之谷汇合。","scenes":[333]},
"335": {"name":"狮子之砦","icon":"castle","info":"北线据点。从南边进砦，由北口进入雪原。","scenes":[335]},
"334": {"name":"独角兽之森","icon":"tree","info":"南线据点。北口回雪崩之森，右下通疯狂山脉。","scenes":[334]},
"336": {"name":"雪原","icon":"snow","info":"从南端进入长雪原。出口在正北，路上的雪洞是支路。","scenes":[337,336,341]},
"338": {"name":"疯狂山脉","icon":"mountain","info":"从山口进入后往上攀登，在山脉上部找到无风之谷的入口。","scenes":[338,340]},
"343": {"name":"无风之谷","icon":"mountain","info":"雪原来路在南边，山脉来路在左上。另一阵营侧的入口会被大齿轮挡住（莱登线挡山脉，尤妮丝线挡雪原），在决斗场击败对方首领后解开。向右穿过山谷，经吊桥到白之门。","scenes":[343,344,342]},
"339": {"name":"白之门","icon":"gate","info":"吊桥北端的城门。莱登线可直接走正门；尤妮丝线正门会被落雷毁坏，须面朝上调查右侧隐藏入口，经暗道拉杆上屋顶进城。","scenes":[339]},
"347": {"name":"白之城下街","icon":"town","info":"分为地面与屋顶两层，南段地面有篝火。面朝上调查室内楼梯可上屋顶，由此通往决斗场，或进支线通道前往收藏库、白之庭与圣堂；西侧地面亦可绕到北段墓地。","scenes":[347,345,409,410,346,349]},
"351": {"name":"决斗场","icon":"gate","info":"城下街北边。穿过场地从北面离开，接着向北到冬之钟。","scenes":[351]},
"353": {"name":"冬之钟","icon":"tower","info":"从城下街北端抵达。大厅内有五间支室（西南为酒窖，其余四间为玩偶房），右上出口经东侧长廊与利德尔家门前通往王座。","scenes":[353,356,360,354,355,375,376,377,378]},
"361": {"name":"王座","icon":"crown","info":"走完冬之钟的东侧长廊，进入中央入口即可到达。","scenes":[361,362,363,364,365,366,367,368,369,370,371,372,373,374]},
"561": {"name":"下水道底层","icon":"stairs","info":"落到最下层后，沿底部中央通道去鱼市场。这里无法沿高台原路爬回市街。","scenes":[56]},
"370": {"name":"血泪之池·上层","icon":"drop","info":"东侧通森林，北面的拷问室可绕回下层。血瀑布边有一处单向落点。","scenes":[37,64]},
"159": {"name":"时计塔外壁","icon":"tower","info":"塔外的透明道路通向顶部。从外壁踏空，落点在永不终焉的茶会。","scenes":[159,158,160]},
"151": {"name":"荒废的娼馆","icon":"house","info":"从上层右上进入。二楼能找到篝火，楼内断边有多处需要戒指的落差。","scenes":[151]},
"148": {"name":"槌球场","icon":"flower","info":"从红城二楼东翼来。按从下到上的顺序穿过六道球门，打开通往柱间过道的门。","scenes":[134,148,142]},
"54": {"name":"大房间","icon":"gate","info":"桌上的小瓶能让人缩小。变小后，北面的洞可单向通往血泪之池。","scenes":[54,136]},
"132": {"name":"兔之国","icon":"rabbit","info":"从红门内的胸像传到密室，再用兔之键进入。离开时走南口。","scenes":[132]},
"40": {"name":"茸村后庭","icon":"mushroom","info":"村子北端的隐藏区域。出口在后庭南边。","scenes":[40]},
"950": {"name":"屠宰场篝火侧室","icon":"gate","info":"从篝火房右上角的门进入。回程走侧室内的南口。","scenes":[95]},
"20": {"name":"魔女之家","icon":"house","info":"从精神病栋的门折返进入。同一扇门也可能通往残骸。","scenes":[20,21]},
"70": {"name":"魔女之家的残骸","icon":"house","info":"与魔女之家共用病栋中的入口。南口回到病栋的走廊。","scenes":[70]},
"350": {"name":"白之庭","icon":"flower","info":"白之城下街的支线尽头，黑骑士琳达梅尔所在处。从屋顶进支线通道后，须用万能钥匙开南侧锁门才能进入。","scenes":[350]},
"357": {"name":"圣堂","icon":"church","info":"白之城下街西侧屋顶北端的建筑，格尔达与雪人支线所在处。须经屋顶支线通道西口绕入西侧屋顶南段再向北抵达，地面层的门无法进入。","scenes":[357]},
"359": {"name":"收藏库","icon":"gate","info":"藏在屋顶支线通道北墙的隐藏房间，幽灵猎人卡纳奇支线关键点。面朝上调查暗门两次进入，铁栅栏前有松动木板陷阱。","scenes":[359]}
},
"roads": [
{"a":1,"b":51,"kind":"walk","f":"从下层篝火往上进门，出来后沿阶梯绕到上层偏右的门，进入兔子洞。台阶边的落差不用跳。","r":"从兔子洞右下角的门回到上层。从上层下行，走通往下层篝火的内门。","path":[1,51],"guide":[[1,1,20,53],[1,2],[51]],"returnGuide":[[51,6],[1,0,15,42],[1]]},
{"a":51,"b":52,"kind":"walk","f":"在洞穴北段依次穿过三扇小门，再走最里面的北门进斩首介绍所。","r":"从介绍所南端返回时，会直接落在兔子洞第一扇小门下方，与进介绍所时的那扇门隔着三次转移。","path":[51,52],"guide":[[51,3,18,16],[51,1,16,14],[51,2,18,11],[51,8],[52]],"returnGuide":[[52,0],[51]]},
{"a":52,"b":5,"kind":"walk","f":"穿过介绍所，走北端的门到市街北区。沿街向下，走南侧靠中间的出口进西区。","r":"从西区往北回到北区，找右侧通向介绍所的门。早期回门受进行度限制。","path":[52,2,5],"guide":[[52,1],[2,1,31,64],[5]],"returnGuide":[[5,3,46,0],[2,0],[52]]},
{"a":51,"b":53,"kind":"gate","f":"在柴郡猫旁边开左侧红门。第一次需要一把万能钥匙。","r":"从红门内往南，到底部中央偏左的出口回洞穴。","path":[51,53],"guide":[[51,0],[53]],"returnGuide":[[53,0],[51]]},
{"a":51,"b":54,"kind":"walk","f":"在洞穴中段走偏右的门，进入放着小瓶和桌子的大房间。","r":"保持正常大小，从南侧来时的门回兔子洞。","path":[51,54],"guide":[[51,7],[54]],"returnGuide":[[54,0],[51]]},
{"a":54,"b":370,"kind":"safe","f":"在桌前取“喝了我吧”，留在房内饮用。缩小后钻进上方小洞，可以直接落在血池上层西北侧。","r":"","path":[54,136,37],"guide":[[54,1],[136,0],[37]]},
{"a":53,"b":47,"kind":"lift","f":"从红门内朝左上走，经过成排胸像，走左侧通道坐升降机到顶，出洞。","r":"在森林西端入口图的左上乘升降机下行，从底部出口回胸像走廊。","path":[53,55,47],"guide":[[53,1],[55,1],[47]],"returnGuide":[[47,0],[55,0],[53]]},
{"a":53,"b":12,"kind":"one","f":"SEN 为 0 或更低时，红门内南部的墙上会出现隐藏门，门后是病栋一楼。","r":"","path":[53,67],"senForward":"low","guide":[[53,7],[67,2,29,24],[66,0],[12]]},
{"a":5,"b":58,"kind":"walk","f":"进入市街西区，往左下走，在街区西侧边缘上桥。","r":"横穿桥面到最右端，进入市街西区。","path":[5,58],"guide":[[5,5],[58]],"returnGuide":[[58,0],[5]]},
{"a":58,"b":33,"kind":"walk","f":"沿桥往左走到底，穿过桥上的战斗区域，从西端进入墓地右下角。","r":"走墓地右下角的东侧出口上桥。","path":[58,33],"guide":[[58,1],[33]],"returnGuide":[[33,1],[58]]},
{"a":5,"b":12,"kind":"walk","f":"西区第一个十字路口向左，在左上方的白色建筑进门。","r":"从医院前台往下，走大厅南门回市街。","path":[5,12],"guide":[[5,0],[12]],"returnGuide":[[12,2],[5]]},
{"a":5,"b":4,"kind":"walk","f":"往西区右下方的绞刑架广场，从下方街口出去。喷泉旁的门锁着时，可以走南边的桥绕到广场。","r":"从街区西段走左上方出口，回到绞刑架广场南侧。","path":[5,4],"guide":[[5,6],[4]],"returnGuide":[[4,0],[5]]},
{"a":4,"b":130,"kind":"walk","f":"往娼馆街右侧走，在通往公园的路口以东，转入向上的小路上桥。","r":"从坦尼尔桥南端回娼馆街。","path":[4,130],"guide":[[4,4],[130]],"returnGuide":[[130,0],[4]]},
{"a":130,"b":56,"kind":"safe","f":"沿桥走到桥之端，从左侧缺口落下，到下水道上段的隐藏平台。这一次下落可以不戴戒指。","r":"","path":[130,131,56],"guide":[[130,1],[131,0],[56]]},
{"a":4,"b":6,"kind":"gate","f":"在下水道入口上方找楼梯，走街道中段的北口。开公园南门需要万能钥匙。","r":"穿过公园南门，沿楼梯回娼馆街。","path":[4,6],"guide":[[4,1],[6]],"returnGuide":[[6,0],[4]]},
{"a":6,"b":8,"kind":"walk","f":"从南门一路往北穿过公园，沿中央的北端出口进市街上层。","r":"从上层南边的街口下行，回到公园北面。","path":[6,8],"guide":[[6,1],[8]],"returnGuide":[[8,0],[6]]},
{"a":8,"b":151,"kind":"gate","f":"往上层右上找娼馆门，用万能钥匙进门后上二楼。","r":"从娼馆一楼下方的门回到市街上层。","path":[8,151],"guide":[[8,2],[151]],"returnGuide":[[151,0],[8]]},
{"a":8,"b":9,"kind":"walk","f":"在上层向左上找北出口，进入狭长街道。穿过战斗区域，尽头向上到学院门外。","r":"从学院门外南口出去，沿狭长街道一直往下回市街上层。","path":[8,153,9],"guide":[[8,1],[153,1],[9]],"returnGuide":[[9,0],[153,0],[8]]},
{"a":9,"b":17,"kind":"event","f":"绕到校舍背后，在 SEN 不高于 0 时看望远镜并等待。","r":"在月面向前走，事件结束后返回望远镜旁。","path":[9,17],"senForward":"low","guide":[[9,5],[17]],"returnGuide":[[17,0],[9]]},
{"a":9,"b":156,"kind":"gate","f":"戴伊迪丝的戒指进正门。上二楼到右侧图书室，清除拦路敌人，再走中央门进学寮长室。从室内北门到茶会。","r":"从茶会南口穿过学寮长室，顺校内走廊下楼，由正门回门外。","path":[9,155,149,156],"guide":[[9,1],[9,2],[155,1],[154,-3,21,20],[154,0],[155,4],[149,1],[156]],"returnGuide":[[156,0],[149,0],[155,0],[9]],"actions":{"3":{"key":"academy","returnAt":[21,21]}}},
{"a":156,"b":24,"kind":"walk","f":"从茶桌向北，穿过桌后正中的大门进塔。","r":"下到塔底，从南口回到茶桌北侧。","path":[156,24],"guide":[[156,1],[24]],"returnGuide":[[24,0],[156]]},
{"a":24,"b":159,"kind":"walk","f":"进入塔内，沿齿轮区向上。过篝火和辉星之兽所在楼层，从楼层南侧偏左的出口到外壁。","r":"从外壁返回出塔的平台，回到塔内后可沿齿轮区下楼。","path":[24,157,158,159],"guide":[[24,1],[157,1],[158,1],[159]],"returnGuide":[[159,1],[158,0],[157,0],[24]]},
{"a":159,"b":43,"kind":"gate","f":"沿透明栈道到塔顶入口，进密码房。观察画作可读出 1852，开门后从北侧进入巢穴。","r":"从巢穴南门下到塔顶，再从南侧偏左的门回外壁。","path":[159,160,43],"guide":[[159,0],[160,1,14,21],[160,4],[43]],"returnGuide":[[43,0],[160,2,32,29],[160,0],[159]]},
{"a":159,"b":156,"kind":"ring","f":"从透明栈道边踏空会落回茶会。只有戴着戒指才能在桌后的落点生还。","r":"","path":[159,156],"guide":[[159,-1],[156]]},
{"a":5,"b":56,"kind":"walk","f":"从市街西区十字路口向下，经中央通道进下水道北段。","r":"沿上段回到最北端，走中央出口返市街西区。","path":[5,56],"guide":[[5,2],[56]],"returnGuide":[[56,0],[5]]},
{"a":4,"b":56,"kind":"walk","f":"从娼馆街右下方进下水道，落在中段右侧。回街区的出口在落点正上方九格。","r":"从下水道中段右侧的出口回到娼馆街。再进入时，落点会在刚才出口的下方。","path":[4,56],"guide":[[4,2],[56]],"returnGuide":[[56,1],[4]]},
{"a":56,"b":561,"kind":"ring","f":"到下水道南半部，走中央长平台的南沿。这里会直落到最下层，起跳前戴好戒指。","r":"","path":[56],"guide":[[56]]},
{"a":561,"b":25,"kind":"walk","f":"落到最下层后继续向下，穿过底部正中的出口，再从小屋往右进入鱼市主街。","r":"从鱼市主街左上回西侧小屋，在屋内靠中间的入口返回下水道底层。","path":[56,25,86],"guide":[[56,2],[25,1],[86]],"returnGuide":[[86,4],[25,0],[56]]},
{"a":47,"b":25,"kind":"lift","f":"贯穿森林向东走，过战斗区域后仍走右口。在尽头的升降机下行，到鱼市主街右下。","r":"从鱼市主街右下的通道坐升降机上行，从顶部出口进森林东端。","path":[47,126,127,128,129,86],"guide":[[47,1],[126,1],[127,1],[128,1],[129,1],[86]],"returnGuide":[[86,2],[129,0],[128,0],[127,0],[126,0],[47]]},
{"a":25,"b":30,"kind":"walk","f":"在鱼市主街北侧进屋，走房间左上通道进冷冻室。从冷冻室右下方的出口去屠宰场。","r":"从屠宰场首间左上返回冷冻室，走左下出口回到鱼市北侧房间。","path":[86,91,92,30],"guide":[[86,0,30,12],[91,2],[92,1],[30]],"returnGuide":[[30,0],[92,0],[91,0,8,15],[86]]},
{"a":30,"b":31,"kind":"walk","f":"从屠宰场首间下方进篝火房。走该房右下门，过屠夫所在的房间，走北口出河岸。","r":"在河岸左上侧入口进屠夫房，走南口回屠宰场篝火房。","path":[30,95,105,31],"guide":[[30,1],[95,1],[105,1],[31]],"returnGuide":[[31,1],[105,0],[95,0],[30]]},
{"a":31,"b":32,"kind":"ride","f":"在河岸中段偏左找到小船，调查后渡水去店里。","r":"回到店外的船上，渡回卡罗尔川。","path":[31,32],"guide":[[31,0],[32]],"returnGuide":[[32,0],[31]]},
{"a":31,"b":9,"kind":"lift","f":"沿河向北换图，走北岸上方偏左的通道乘升降机。出顶层小门，落脚处是学院门外右下角。","r":"从学院门外右下的小门进入升降机，下到底回北岸，再往南回卡罗尔川。","path":[31,107,23,9],"guide":[[31,2],[107,1],[23,0],[9]],"returnGuide":[[9,3],[23,1],[107,0],[31]]},
{"a":33,"b":34,"kind":"walk","f":"从墓地向北走，找北部正中的建筑大门。","r":"从中殿沿中轴往下，经南门回墓地。","path":[33,34],"guide":[[33,3],[34]],"returnGuide":[[34,2],[33]]},
{"a":33,"b":35,"kind":"walk","f":"穿过墓地到左上角，从贴近西侧的北口出去，进入庭园南端。","r":"从庭园左下的边界往南，回到墓地左上角。","path":[33,35],"guide":[[33,4],[35]],"returnGuide":[[35,1],[33]]},
{"a":35,"b":36,"kind":"walk","f":"从南侧篝火先向东穿过庭园绕到中段拉下拉杆，可打通回篝火的捷径；再由拉杆继续向西北绕到左上角，走最西边的北出口到红城正门。","r":"离开红城正门后往下走，回到庭园西北角。已拉下中段拉杆时可直接走正南捷径回篝火。","path":[35,36],"guide":[[35,2],[36]],"returnGuide":[[36,0],[35]]},
{"a":36,"b":148,"kind":"walk","f":"穿正门进大厅，上二楼往右走东翼。向上穿过东翼，进入槌球场。","r":"由球场南侧回到城内。也可以经东翼回大厅，再从南面离开。","path":[36,135,148,134],"guide":[[36,1],[135,2,29,16],[148,2],[134]],"returnGuide":[[134,2],[36]]},
{"a":148,"b":137,"kind":"gate","f":"在槌球场从下往上依次穿六个球门。进开启的门，穿过摆斧的柱间过道，走石像鬼走廊北门。","r":"从女王之间南门出来，经石像鬼走廊和柱间过道返回球场。","path":[134,142,143,137],"guide":[[134,0],[142,1],[143,2],[137]],"returnGuide":[[137,0],[143,0],[142,0],[134]]},
{"a":33,"b":37,"kind":"walk","f":"从墓地西侧靠下的出口出图，抵达血泪之池下层。","r":"在血池下层向右，走东边靠下的出口回墓地。","path":[33,37],"guide":[[33,2],[37]],"returnGuide":[[37,2],[33]]},
{"a":37,"b":63,"kind":"walk","f":"在血池下层向左找拷问室入口，进门后从室内南部开始向上走。","r":"从拷问室下方偏左的南口出去，回到血池低处。","path":[37,63],"guide":[[37,3,12,37],[63]],"returnGuide":[[63,0,18,54],[37]]},
{"a":63,"b":370,"kind":"walk","f":"在拷问室内向上绕，走右上方出口，回到血池上层北岸。","r":"在血池上层北边偏中间进入拷问室，从上往下走可以回下层。","path":[63,37],"guide":[[63,1,44,3],[37]],"returnGuide":[[37,4,30,4],[63]]},
{"a":370,"b":37,"kind":"safe","f":"在血池中部偏右找到血瀑布，沿水流往下踏出，可以直接落到低处。回到高处要绕拷问室。","r":"","path":[37],"guide":[[37]]},
{"a":370,"b":38,"kind":"walk","f":"沿血池上层往右，从东边出口进入小片血池，再走这张图的北口进森林。","r":"从森林中央图右下附近的南口出去，穿过小片血池，再从左口回上层。","path":[37,64,38],"guide":[[37,6],[64,1],[38]],"returnGuide":[[38,0],[64,0],[37]]},
{"a":38,"b":39,"kind":"walk","f":"从中央林地右上进分岔林道，在这张图继续往右上找北口，进入茸村。","r":"走村子南口，再从林道左下回到中央林地。","path":[38,71,39],"guide":[[38,3],[71,1],[39]],"returnGuide":[[39,1],[71,0],[38]]},
{"a":38,"b":74,"kind":"walk","f":"从中央林地右上进分岔林道，转向左上进十字路口。连续四次选左、下、右、上，即到芋虫的居所。","r":"走居所南口会直接回到分岔林道左上，再从林道左下回中央。","path":[38,71,87,88,89,90,74],"guide":[[38,3],[71,3],[87,1],[88,1],[89,1],[90,1],[74]],"returnGuide":[[74,0],[71,0],[38]]},
{"a":38,"b":41,"kind":"walk","f":"在中央林地走最左边的出口，经过老骑士所在的空地，从空地左上北口进公爵宅。","r":"从宅邸前庭南口回老骑士的林地，再向右回中央林地。","path":[38,73,41],"guide":[[38,2],[73,1],[41]],"returnGuide":[[41,0],[73,0],[38]]},
{"a":41,"b":82,"kind":"event","f":"由主厅下半部右门去东翼，走东翼上方左门回到主厅高处，再由左门进入西翼。下楼到地下室，靠右调查沉睡的无限食物进入食道。","r":"从食道上端回地下室，经西翼回主厅高处。走右门穿东翼，改从下方左门返回主厅下半部，再走南门。","path":[41,75,77,81,82],"guide":[[41,1],[75,2,22,33],[76,0,0,7],[75,3,10,12],[77,1],[81,2],[82]],"returnGuide":[[82,0],[81,0],[77,3,19,5],[75,1,22,15],[76,1,0,28],[75,0],[41]]},
{"a":370,"b":44,"kind":"gate","f":"在血池上层找最左侧的桥，沿桥往南下到池底。过拷问女王后，调查房间左下方的镜子。","r":"从森林入口北侧调查镜子回到池底，沿长桥向北回到血池上层。","path":[37,65,44],"guide":[[37,5],[65,0],[44]],"returnGuide":[[44,2],[65,1],[37]]},
{"a":44,"b":45,"kind":"walk","f":"从入口往南进大森林，沿可走的平台一路向左下，走西侧靠下的边界进废站。","r":"从废站右下侧回大森林，向东北找北口回镜子入口。","path":[44,161,45],"guide":[[44,1,12,24],[161,0],[45]],"returnGuide":[[45,0],[161,2,120,0],[44]]},
{"a":45,"b":57,"kind":"one","f":"在站台向列车长出示车票后上车。出车厢到夜鬼之崖，找到夜鬼搭乘，抵达后沿北口进街区。","r":"","path":[45,163,164,46,57],"guide":[[45,1],[163,0],[164,0],[46,0],[57]]},
{"a":57,"b":165,"kind":"walk","f":"沿库因兰德街区往北，进最上方居中的城堡门。","r":"从城堡底部中央的门回街区。","path":[57,165],"guide":[[57,2],[165]],"returnGuide":[[165,0],[57]]},
{"a":101,"b":202,"kind":"gate","f":"从图书室左下通道进地下牢，往右上方找通往迷宫大厅的门。","r":"从迷宫大厅右上的门回地下牢，走地下牢左上通道回图书室。","path":[101,152,202],"guide":[[101,1],[152,3],[202]],"returnGuide":[[202,0],[152,0],[101]]},
{"a":165,"b":202,"kind":"gate","f":"在女王城堡内部走右上通道，连到迷宫的入口大厅。","r":"大厅下方的棋子会挡住去路。先从女王城堡侧进过一次，才能经大厅底部正中的通道返回城堡。","path":[165,202],"guide":[[165,5],[202]],"returnGuide":[[202,1],[165]]},
{"a":25,"b":26,"kind":"walk","f":"从鱼市主街最右侧进港口。穿过铃声响起的战斗区，走港口右上的北口到海边。","r":"走海边南口回港口，再由港口左侧出口回鱼市场。","path":[86,93,26],"guide":[[86,3],[93,2],[26]],"returnGuide":[[26,1],[93,0],[86]]},
{"a":26,"b":27,"kind":"gate","f":"沿海边走到最北端，调查餐厅正门。","r":"从餐厅底部的门离开，回海边北端。","path":[26,27],"guide":[[26,3],[27]],"returnGuide":[[27,0],[26]]},
{"a":26,"b":28,"kind":"walk","f":"在海边中段偏左找下潜点，调查后进入腐死海。","r":"回到最初潜入的房间，从右侧原下潜点返回海边。","path":[26,28],"guide":[[26,0],[28]],"returnGuide":[[28,0],[26]]},
{"a":28,"b":125,"kind":"walk","f":"从入水处向左，下一张图走左下。到大王乌贼的岔路，在西侧中段出图，接着横穿下一屏，走西口到住所外围，再进洞口。","r":"由住所南口出去，往右穿回岔路。沿刚才那条横向通道向东回大王乌贼一带，再走右上出口，回下潜点。","path":[28,117,118,124,125],"guide":[[28,2],[117,1],[118,2,0,19],[123,2],[124,2],[125]],"returnGuide":[[125,0],[124,0],[123,0,29,12],[118,1],[117,0],[28]]},
{"a":125,"b":11,"kind":"lift","f":"在住所里向左走到下潜升降机。乘到最底，出机舱即到船之墓场东侧。","r":"到墓场右侧找升降机，升到顶部后回住所。","path":[125,10,11],"guide":[[125,1],[10,1],[11]],"returnGuide":[[11,0],[10,0],[125]]},
{"a":11,"b":112,"kind":"gate","f":"从船群北侧登上客船亚特兰蒂斯，进客船内北墙偏左的房门。","r":"从旅宿下方回客船，走南侧出口回到船群。","path":[11,114,112],"guide":[[11,2,31,8],[114,2],[112]],"returnGuide":[[112,0],[114,1,49,23],[11]]},
{"a":11,"b":14,"kind":"walk","f":"首次先穿过客船亚特兰蒂斯抵达西侧，再从墓场左下走进下一片船群。走到中央靠下的登船处进幽冥号。","r":"从船内西南侧离船，回到外侧船群，再往右回墓场。","path":[11,13,14],"guide":[[11,2,31,8],[114,0,13,23],[11,3],[13,0],[14]],"returnGuide":[[14,0],[13,1],[11]]},
{"a":14,"b":139,"kind":"walk","f":"登船后先走西段北口到中段。向南走中段的南口，落在东段南端，再向北下到船底。走船底南侧的大洞进入深海。","r":"从深海右上口回船底，走北侧楼梯回东段。沿东段向南换到中段，再往北回西段，由西段南口离船。","path":[14,15,139],"guide":[[14,1,10,8],[14,3,40,28],[14,5],[15,1],[139]],"returnGuide":[[139,0],[15,0],[14,4,66,28],[14,2,36,7],[14]]},
{"a":31,"b":304,"kind":"ride","f":"从河岸北口换图，找右下方的小船。这个存档通关过 G 结局后，船才会出现。","r":"在雪园南端乘原来的小船，回北岸后往南走。","path":[31,107,304],"guide":[[31,2],[107,2],[304]],"returnGuide":[[304,1],[107,0],[31]]},
{"a":304,"b":310,"kind":"one","f":"从登船点一路向北走到门前。SEN 高于 30 且本周目在迷宫入口见过梅贝尔时，开门可到看护墓地。","r":"","path":[304,310],"senForward":"clear","guide":[[304,0],[310]]},
{"a":310,"b":348,"kind":"one","f":"由病房左下进大厅，走楼梯拉杆开电梯。在各层收集火种，点大厅烛台开北路。穿过最深处房间，乘后方升降机离开。","r":"","path":[310,312,328,329,330,348],"guide":[[310,0],[312,5],[328,0],[329,2],[330,0],[348]]},
{"a":348,"b":331,"kind":"walk","f":"在牢狱里往右走，从下边的出口来到雪道。","r":"进雪道左上方的门，回牢狱。","path":[348,331],"guide":[[348,0],[331]],"returnGuide":[[331,0],[348]]},
{"a":331,"b":332,"kind":"walk","f":"沿雪道向右走到地图尽头，进入白之海滨。","r":"从海滨最左侧回雪道。","path":[331,332],"guide":[[331,1],[332]],"returnGuide":[[332,0],[331]]},
{"a":332,"b":333,"kind":"walk","f":"沿海岸一直向右，东端出口通雪崩之森。","r":"走森林左侧的出口回海滨。","path":[332,333],"guide":[[332,1],[333]],"returnGuide":[[333,0],[332]]},
{"a":333,"b":335,"kind":"gate","f":"在林地中段向北，走上边缘的出口前往狮子之砦。","r":"从砦的南口回森林。","path":[333,335],"guide":[[333,1],[335]],"returnGuide":[[335,0],[333]]},
{"a":333,"b":334,"kind":"gate","f":"在林地中段转向南，走下边缘的出口前往独角兽之森。","r":"从林地北口回到雪崩之森。","path":[333,334],"guide":[[333,2],[334]],"returnGuide":[[334,0],[333]]},
{"a":335,"b":336,"kind":"gate","f":"沿砦内北口向上，穿过小片雪地后继续向北进长雪原。尤妮丝线时北口会被大齿轮挡住，须在决斗场击败莱登后解开。","r":"从长雪原正南回小雪地，继续向南回砦。","path":[335,337,336],"guide":[[335,1],[337,1],[336]],"returnGuide":[[336,0],[337,0],[335]]},
{"a":334,"b":338,"kind":"gate","f":"从森林右下方的东口出去，登山口在下一张图的上方。莱登线时东口会被大齿轮挡住，须在决斗场击败尤妮丝后解开。","r":"从山口向左回森林。","path":[334,338],"guide":[[334,1],[338]],"returnGuide":[[338,0],[334]]},
{"a":336,"b":343,"kind":"walk","f":"横越长雪原，一直朝北找正中的出口。中段偏左的雪洞是岔路。","r":"从山谷南端中央出口回雪原。尤妮丝线时南口有大齿轮挡路，须在决斗场击败莱登后解开。","path":[336,343],"guide":[[336,1],[343]],"returnGuide":[[343,2],[336]]},
{"a":338,"b":343,"kind":"walk","f":"从山口上方进入山体，沿台地向上攀，到上部中央出口进谷。","r":"在谷地左上走山口，经山体一路下行回入口。莱登线时左上山口有大齿轮挡路，须在决斗场击败尤妮丝后解开。","path":[338,340,343],"guide":[[338,1],[340,1],[343]],"returnGuide":[[343,0],[340,0],[338]]},
{"a":343,"b":339,"kind":"walk","f":"从谷地右上方出去，穿过战斗区域继续向右，上吊桥后向北走到底。","r":"从门前南口下吊桥，在桥南端向左，穿过战斗区域回山谷。","path":[343,344,342,339],"guide":[[343,1],[344,1],[342,1],[339]],"returnGuide":[[339,0],[342,0],[344,0],[343]]},
{"a":339,"b":347,"kind":"gate","f":"莱登线可从白之门正门直接北上进城下街地面。尤妮丝线正门被落雷毁坏时，面朝上调查最右侧隐藏入口进暗道，处理噩梦灵后拉杆接通梯子上屋顶，再面朝上调查屋顶楼梯下回地面。","r":"回白之门走城下街地面南口。若正门被毁，可面朝上调查地面楼梯上屋顶，经右侧暗道回白之门。","path":[339,347],"guide":[[339,1],[347]],"returnGuide":[[347,4],[339]]},
{"a":347,"b":351,"kind":"walk","f":"面朝上调查地面楼梯上屋顶，向左换到西侧屋顶东北段。走右上出口到地面西北高台，贴左沿安全下跳进墓地（无需戒指），再走最北口进决斗场；也可由地面西侧下口经西侧地面绕到墓地。","r":"走决斗场南口回北部墓地。返回南段既可拉墓地南侧拉杆开地面栅门捷径，也可走西侧地面绕回南段。屋顶落差只能向下跳。","path":[347,351],"guide":[[347,3],[409,3],[410,2],[347,-2,1,19],[347,2],[351]],"returnGuide":[[351,0],[347]]},
{"a":351,"b":353,"kind":"walk","f":"穿过决斗场，走北面中央出口，再沿下一段街道向北进冬之钟。","r":"走大厅最南端的出口，再向南回决斗场。","path":[351,352,353],"guide":[[351,1],[352,1],[353]],"returnGuide":[[353,1],[352,0],[351]]},
{"a":353,"b":361,"kind":"walk","f":"从大厅右上进入长廊，向右走到底换图，再进房间中央偏上的入口。","r":"从王座南侧出来，走左下回长廊，沿长廊一直往左回大厅。","path":[353,356,360,361],"guide":[[353,2],[356,2],[360,1],[361]],"returnGuide":[[361,0],[360,0],[356,1],[353]]},
{"a":53,"b":132,"kind":"gate","f":"在胸像长廊调查通往兔之国的胸像，被送到密室后，用兔之键开身旁的门。","r":"从南口回到密室，调查身边的胸像返回走廊。返回的胸像在低 SEN 时也能用。","path":[53,53,132],"senForward":"clear","guide":[[53,4,23,37],[53,2],[132]],"returnGuide":[[132,0],[53,6,51,24],[53]]},
{"a":39,"b":40,"kind":"walk","f":"走到茸村北边，穿过消失的建筑原先占据的位置，从村子北缘进入后庭。","r":"从后庭南端的出口往下，回到茸村。","path":[39,40],"senForward":"low","guide":[[39,0],[40]],"returnGuide":[[40,0],[39]]},
{"a":30,"b":950,"kind":"gate","f":"从屠宰场首间向下进篝火房。面对篝火右上方的小门，调查后进入侧室。","r":"走侧室南口回篝火旁，再从篝火房左上方回到屠宰场首间。","path":[30,95,95],"senForward":"low","guide":[[30,1],[95,3,10,9],[95]],"returnGuide":[[95,4,42,12],[95,0],[30]]},
{"a":12,"b":20,"kind":"gate","f":"进前台右门，在一楼先开下方房间的拉杆，再走右上楼梯。进二楼右上角的门，在有助言处转身出门，再回头调查楼梯间里刚穿过的门。","r":"从魔女之家南口回走廊，转身进楼梯间，沿另一端进病栋，打开通往前台的捷径。","path":[12,66,68,69,67,68,20],"senForward":"house","guide":[[12,0],[66,5],[68,1,40,9],[69,7,42,5],[67,16,148,24],[68,4,40,28],[20]],"returnGuide":[[20,0],[67,16,148,24],[68,0,9,28],[69,9,30,44],[69,11,5,33],[12]]},
{"a":12,"b":70,"kind":"gate","f":"进前台右门，开一楼下方房间的拉杆后走右上楼梯。进二楼右上角的门，在有助言处转身出门，再回头调查楼梯间里刚穿过的门。","r":"从残骸南口回走廊，转身进楼梯间，沿另一端进病栋，打开通往前台的捷径。","path":[12,66,68,69,67,68,70],"senForward":"ruins","guide":[[12,0],[66,5],[68,1,40,9],[69,7,42,5],[67,16,148,24],[68,3,40,28],[70]],"returnGuide":[[70,0],[67,16,148,24],[68,0,9,28],[69,9,30,44],[69,11,5,33],[12]]},
{"a":12,"b":85,"kind":"gate","f":"前台右门进一楼，先去东南尽头的蓝椅房拉杆。回一楼走东北新门，穿器材走廊到二楼。选上排最右门，在“就是这里！”处往下折返，横穿黑纹长廊走左门。三楼进中央木门，四楼上宽楼梯，进隔离房间后一路向北。","r":"从隔离房间南口下到四楼平台。向西走到底穿门回前台，同时开通前台左侧捷径。","path":[12,66,67,66,68,69,67,68,69,69,85],"guide":[[12,0],[66,2,40,34],[67,3,53,24],[66,5],[68,1,40,9],[69,7,42,5],[67,16,148,24],[68,0,9,28],[69,9,30,44],[69,10],[85]],"returnGuide":[[85,0],[69,11],[12]]},
{"a":347,"b":359,"kind":"gate","f":"从地面面朝上调查楼梯上屋顶，走左侧通道口进支线通道。到北墙偏左（助言西侧），面朝上调查暗门显现后再朝上调查一次进入收藏库。","r":"从收藏库南口返回支线通道，走东口回屋顶，再面朝上调查屋顶楼梯下回地面。","path":[347,409,346,359],"guide":[[347,3],[409,2],[346,0],[359]],"returnGuide":[[359,0],[346,2],[409,0],[347]]},
{"a":347,"b":350,"kind":"gate","f":"从地面面朝上调查楼梯上屋顶，走左侧通道口进支线通道。用万能钥匙打开东南侧锁门，沿通道南下到底进入白之庭。","r":"从白之庭北口回支线通道，向北穿过门走东口回屋顶，再面朝上调查屋顶楼梯下回地面。","path":[347,409,346,350],"guide":[[347,3],[409,2],[346,1],[350]],"returnGuide":[[350,0],[346,2],[409,0],[347]]},
{"a":347,"b":357,"kind":"walk","f":"从地面面朝上调查楼梯上屋顶，走左侧通道口进支线通道，再走通道西口进入西侧屋顶南段（无需万能钥匙）。沿屋顶一路向北，进西北角的圣堂门。","r":"从圣堂南门回到西侧屋顶南段，向南进东南侧房门回支线通道，再经东口回屋顶下回地面。","path":[347,409,346,410,357],"guide":[[347,3],[409,2],[346,3],[410,0],[357]],"returnGuide":[[357,0],[410,3],[346,2],[409,0],[347]]}
],
"sheets": [
{"tab":"市街与兔子洞","title":"路德维希市街","eng":"LUTWIDGE TOWN","focus":5,"dots":{"1":[75,274],"51":[215,274],"52":[366,274],"5":[520,274],"4":[691,274],"130":[861,274],"54":[215,113],"370":[365,77],"58":[501,109],"33":[626,67],"6":[710,142],"8":[850,93],"53":[215,440],"47":[74,510],"12":[393,409],"56":[635,425],"561":[788,437],"25":[858,548],"132":[86,369],"20":[321,527],"70":[495,528],"85":[477,350]}},
{"tab":"墓地与红城","title":"利德尔墓地","eng":"LIDDELL CEMETERY","focus":33,"dots":{"5":[68,281],"58":[216,281],"33":[389,281],"34":[382,102],"35":[554,182],"36":[688,109],"148":[845,179],"137":[855,327],"37":[392,477],"63":[552,483],"370":[658,386],"38":[823,489],"44":[208,501]}},
{"tab":"森林与里路","title":"胞子之森","eng":"SPORE FOREST","focus":38,"dots":{"370":[72,197],"38":[225,197],"39":[231,77],"74":[424,81],"41":[425,205],"82":[623,115],"37":[71,353],"44":[221,353],"45":[407,353],"57":[595,353],"165":[776,353],"202":[774,503],"101":[534,508],"40":[65,68]}},
{"tab":"学院与河岸","title":"牛津学院","eng":"OX WARD UNIVERSITY","focus":9,"dots":{"6":[74,222],"8":[221,223],"151":[221,76],"9":[398,225],"17":[423,77],"156":[606,224],"24":[792,153],"159":[817,327],"43":[835,481],"31":[393,412],"32":[218,493],"304":[579,498],"30":[94,397]}},
{"tab":"港口与深海","title":"比林斯门鱼市场","eng":"BILLINGSGATE FISH MARKET","focus":25,"dots":{"53":[82,87],"47":[209,152],"56":[86,302],"561":[218,310],"25":[386,302],"30":[406,139],"31":[558,77],"26":[558,302],"27":[687,172],"28":[720,335],"125":[859,399],"11":[685,496],"112":[835,532],"14":[462,499],"139":[274,514],"950":[262,67]}},
{"tab":"冬之钟","title":"冬之钟","eng":"WINTERBELL","focus":333,"dots":{"31":[72,108],"304":[226,108],"310":[411,108],"348":[611,108],"331":[816,108],"332":[799,232],"333":[618,237],"335":[443,202],"336":[249,201],"334":[447,336],"338":[254,337],"343":[102,301],"339":[100,435],"347":[271,435],"351":[455,435],"353":[631,435],"361":[820,435],"359":[115,538],"350":[271,538],"357":[430,538]}}
],
"plans": {
"1": {"n":"坠落之间","w":40,"h":75,"g":"/wD/AD4AAQQPDwECFwABBA8PAQIXAAEEDw8BAhcAAQQPDwECFwABBA8PAQIXAAEEDw8BAhcAAQQIDwEAAw8BAAIPAQIXAAEEDw8BAhcAAQQMDwEAAg8BAhcAAQQBDw0AAQ8BAhcAAQQCDwsAAg8BAhcAAQQCDwEADA8BAhcAAQQCDwEADA8BAhcAAQQCDwEABA8BBAcPAQIXAAEEAg8BAAwPAQIXAAEEAg8BAAwPAQIXAAEEAg8BAAwPAQIXAAEEAg8BAAwPAQIXAAEEAg8BAAwPAQIXAAEEAg8BAAwPAQIXAAEEAQ8NAAEPAQIXAAEEAg8LAAIPAQIXAAEEDA8BAAIPAQIXAAEEDA8BAAIPAQIXAAEEDA8BAAIPAQIXAAEEDA8BAAIPAQIXAAEEDA8BAAIPAQIXAAEEBQ8BAAYPAQACDwECFwABBAIPAQAJDwEAAg8BAhcAAQQBDw0AAQ8BAhcAAQQBDwwAAg8BAhcAAQQBDwMACw8BAhcAAQQCDwEADA8BAhcAAQQPDwECFwABBA8PAQIXAAEEDw8BAhcAAQQPDwECFwABBA8PAQIXAAEEDw8BAhcAAQQHDwEABw8BAhcAAQQPAAECFwABBAEPDgABAhcAAQQDDwkAAw8BAhcAAQQDDwkAAw8BAhcAAQQDDwkAAw8BAhcAAQQBAAIPCQACDwEAAQIXAAEEAw8JAAMPAQIXAAEEAg8LAAIPAQIXAAEEAw8JAAMPAQIXAAEEAg8LAAIPAQIYAAEIAQwBAAMPBgABDwEKAQgbAAEMCQ8BCh4AAQgBDAEABA8BCgEIIQAFCP8AKgA=","v":"/wD/AP8AjAABARwADQEcAAsBHQABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAScAAQEnAAEBJgANARwACwEnAAEBJwABAScAAQEnAAEBJwABAScAAQEdAAEBCQABARwADQEbAAwBHAADASYAAQH/AB0AAQEgAA8BGgAOARwACQEfAAkBHwAJAR8ACQEfAAkBHgALAR4ACQEeAAsBHQABAQMABgH/AKAA","fire":[[20,60]],"ports":[[1,15,42,20,54],[1,20,53,15,43],[51,25,22,54,63]],"doorInfo":[{"cells":[[15,42,20,54,2]],"branch":""},{"cells":[[20,53,15,43,2]],"branch":"","condition":"首次需染血的钥匙或万能钥匙"},{"cells":[[25,22,54,63,0]],"branch":""}],"falls":[{"k":"ring","p":[[15,46]],"t":[0,0,9]},{"k":"ring","p":[[14,45]],"t":[0,0,10]},{"k":"ring","p":[[16,24],[17,24],[18,24],[19,24],[20,24],[21,24],[22,24],[23,24],[24,24],[25,24]],"t":[0,0,10]},{"k":"ring","p":[[23,44]],"t":[0,0,10]},{"k":"ring","p":[[14,43],[14,44]],"t":[0,0,11]},{"k":"ring","p":[[16,44],[16,45],[17,44],[18,44],[19,44],[20,44],[21,44],[22,44]],"t":[0,0,11]},{"k":"ring","p":[[24,44],[25,44]],"t":[0,0,11]},{"k":"ring","p":[[26,43]],"t":[0,0,11]},{"k":"ring","p":[[14,34]],"t":[0,0,20]},{"k":"ring","p":[[26,34]],"t":[0,0,20]},{"k":"ring","p":[[15,35],[16,35],[17,35],[18,35],[19,35],[20,35],[21,35],[22,35],[23,35],[24,35]],"t":[0,0,8]},{"k":"ring","p":[[14,23]],"t":[0,0,31]},{"k":"ring","p":[[26,23]],"t":[0,0,31]}],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[935,945],[1375,1385],[1735,1745],[2180,2186],[2214,2220],[935,1375],[1385,1745],[1735,1815],[2174,2214],[2180,2420],[2185,2225]],"seams":[],"caps":[[905,945],[934,935],[946,945],[981,941],[1374,1375],[1386,1385],[1420,1380],[1695,1735],[1746,1745],[1774,1775],[1779,1739],[1783,1743],[1785,1745],[1814,1815],[1855,1815],[2140,2180]],"jumps":[[1855,2215,"ring",1815,2215],[1814,2214,"ring",1815,2214],[981,1381,"ring",941,1381],[1783,2183,"ring",1743,2183],[1774,2214,"ring",1775,2214],[1779,2219,"ring",1739,2219],[1785,2225,"ring",1745,2225],[1746,2186,"ring",1745,2186],[1374,2174,"ring",1375,2174],[1386,2186,"ring",1385,2186],[1420,1740,"ring",1380,1740],[934,2174,"ring",935,2174],[946,2186,"ring",945,2186]],"fires":[[2420,2420]],"sites":[],"destinations":[[0,1695,1735],[1,2140,2180],[2,905,945]],"arrivals":[[945,945],[1735,1735],[2180,2180]],"gates":[]}]}},
"2": {"n":"路德维希市街 · 北区","w":75,"h":65,"g":"/w//D/8P/w//D/8Plw8qACEPKgAhDyoAIQ8BAAEPIQABDwYAIQ8BACYPAQAjDwEAJg8BACMPAQBKDwEASg8BAEoPAQBKDwEASg8BAEoPAQBKDwEASg8BAEoPAQBKDwEASg8BADwPDQABDwEAQQ8EAAMPAQABDwEAOg8BAA8PAQAKDwEALw8BAA8PAQABDwkAAQ8KADUPAQABDwUACA8BAAQPAgAbDwcAEg8IAAgPAQAEDwIADA8IAAoPBAASDwgABA8BAAMPAQAEDw8ABw8CAAgPAwATDwcABQ8BAAMPAQAEDwsADA8BAAgPAQABDwEAEw8EAAEPAgAFDwEAAw8BAAgPBwAYDwEAEg8HABIPBwAYDwEABQ8BAAMPAQAIDwMAAg8BABMPBwAYDwEAEg8DABYPBQABDwEAGA8BABIPAwAWDwcALA8BABcPBwAsDwEAAw8HAA0PBwARDwQADg8RAAgPBgADDwYADA8BABYPEQAIDwMABg8GAAwPAQAWDxEACA8DAAYPBgAIDwIAGQ8GAAEPBQABDwQAAw8DAAsPBgAGDwIADQ8EAAoPEQADDwEAAQ8BAAsPBgAGDwIAAg8DAAgPAgAEDwUAAw8QAAcPAQAKDwYACg8DABcPAwAEDwgABw8BAAoPBgAKDwMAHg8IAAcPAQAKDwYACg8DAB4PBAALDwEACg8GACsPBAAYDwIACQ8BAAUP","v":"/wD/AP8A/wD/AP8AlwAqASEAKgEhACoBIQABAQEAIQEBAAYBIQABASYAAQEjAAEBJgABASMAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQEBAAkBAQAKATUAAQEBAAUBCAABAQQAAgE0AAgBCAABAQQAAgEMAAgBIAAIAQgAAQEEAA8BJwAHAQkAAQEEAAsBKwAEAQEAAgEJAAEBCAAHASsABwESAAcBKwADAQIAAQETAAcBKwADARYABQEBAAEBKwADARYABwEsAAEBFwAHASwAAQEDAAcBDQAHASMAEQERAAYBIwARAREABgEjABEBEQAGASMABgEBAAUBAQAEAREABgEjABEBEQAGASMAEAESAAYBJAADAQQACAESAAYBKwAIARIABgErAAQBFgAGASsABAEYAAIBDwA=","fire":[[24,58]],"ports":[[52,70,27,18,7],[5,32,64,46,1],[5,59,64,68,1]],"doorInfo":[{"cells":[[70,27,18,7,0]],"branch":""},{"cells":[[30,64,46,1,0],[31,64,46,1,0],[32,64,46,1,0],[33,64,46,1,0]],"branch":""},{"cells":[[58,64,68,1,0],[59,64,68,1,0]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1700,15],[1711,15],[1769,15],[1855,15],[1872,15],[1922,15],[3642,15],[4535,15]],"/wD/AP8A/wD/AP8AlwATAQEACgEBAAsBIQANAQEAHAEhABgBAQAQASIAAQEBAA4BAQASAQEABgEhAAEBJgABASMAAQEmAAEBIwABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAQFKAAEBSgABAQEACQEBAAoBNQABAQEABQEIAAEBBAACATQACAEIAAEBBAACAQwACAEgAAgBCAABAQQADwEnAAcBCQABAQQACwErAAQBAQACAQkAAQEIAAcBKwAHARIABwErAAMBAgABARMABwErAAMBFgAFAQEAAQErAAMBFgAHASwAAQEXAAcBLAABAQMABwENAAcBIwARAREABgEjABEBEQAGASMAEQERAAYBIwAGAQEABQEBAAQBEQAGASMAEQERAAYBIwANAQEAAgESAAYBJAADAQQACAESAAYBKwAIARIABgErAAQBFgAGASsABAEYAAIBDwA="]},"guideSites":[[31,25,"红之兽初遇","2/58","从介绍所进入市街北区时触发这一段，先确认进行度和 SEN。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[1756,1764],[1839,1870],[4299,4306],[4756,4757],[4783,4784],[1756,4756],[1764,1839],[1870,2020]],"seams":[],"caps":[[2095,2020],[4374,4299],[4831,4756],[4832,4757],[4859,4784]],"jumps":[],"fires":[[4374,4299]],"sites":[[1906,1906]],"destinations":[[0,2095,2020],[1,4831,4756],[1,4832,4757],[2,4859,4784]],"arrivals":[[2020,2020],[4756,4756],[4783,4783]],"gates":[3406,4081]},{"lines":[[1682,1699],[1756,1757],[1774,1782],[1857,1870],[4299,4306],[4756,4757],[4783,4784],[1682,1757],[1699,1774],[1756,4756],[1782,1857],[1870,2020]],"seams":[],"caps":[[2095,2020],[4374,4299],[4831,4756],[4832,4757],[4859,4784]],"jumps":[],"fires":[[4374,4299]],"sites":[[1906,1906]],"destinations":[[0,2095,2020],[1,4831,4756],[1,4832,4757],[2,4859,4784]],"arrivals":[[2020,2020],[4756,4756],[4783,4783]],"gates":[3406,4081]}]}},
"3": {"n":"娼馆街 · 东段","w":40,"h":30,"g":"fQ8DACYPAgAmDwIAJg8CACYPAgAmDwIAJg8CAAwPBAAWDwIADA8EABYPCAAGDwQACw8EAAcPCAAGDwUACg8EAAEPGQALDwMAAQ8ZAAsPAwABDxoACg8DAAEPGgAKDwMAAQ8XAA0PAwABDxUADw8BAAMPFgAFDwoAAw8EABAPEQADDwQAGw8FACMPAwD/Dx8P","v":"fQADASYAAgEmAAIBJgACASYAAgEmAAIBJgACAQwABAEWAAIBDAAEARYACAEGAAQBCwAEAQcACAEGAAUBCgAEAQEAGQELAAMBAQAZAQsAAwEBABoBCgADAQEAGgEKAAMBAQAXAQ0AAwEBABUBDwABAQMAFgEFAAoBAwAEARAAEQEDAAQBGwAFASMAAwH/AB8A","fire":[],"ports":[[4,0,17,78,16],[59,6,3,15,14]],"doorInfo":[{"cells":[[0,13,78,16,0],[0,14,78,16,0],[0,15,78,16,0],[0,16,78,16,0],[0,17,78,16,0],[0,18,78,16,0],[0,19,78,16,0],[0,20,78,16,0],[0,21,78,16,0]],"branch":""},{"cells":[[6,3,15,14,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[531,15],[580,15],[695,15]],"fQADASYAAgEmAAIBJgACASYAAgEmAAIBJgACAQwABAEWAAIBDAAEARYACAEGAAQBCwAEAQcACAEGAAUBCgAEAQEACwEBAA0BCwADAQEAFAEBAAQBCwADAQEAGgEKAAMBAQAaAQoAAwEBAA8BAQAHAQ0AAwEBABUBDwABAQMAFgEFAAoBAwAEARAAEQEDAAQBGwAFASMAAwH/AB8A"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[521,526],[126,526],[521,681]],"seams":[],"caps":[[680,681]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,680,681],[1,126,126]],"arrivals":[[126,126],[641,641]],"gates":[]}]}},
"4": {"n":"娼馆街 · 西段","w":80,"h":30,"g":"BQ8DACgPAwAiDwMAKA8DACIPAwAoDwMAIg8DACgPAwAiDwMAKA8DACIPAwAoDwMAIg8DACgPAwAhDwQAKA8DACEPBAAoDwMAIQ8EAAwPBAAXDwQADA8EABEPBAAMDwQAFw8EAA4PAQASDwoABg8FAAoPHAACDwEAGA8EAAYPBQAKDwoAAw8DAAMPDQAXDw8ACg8tAAoPDwAEDzMACg9GAA4PQgAOD0IAEA9AABQPIAAGDwYABA8MABQPHgAIDwMABw8MACAPBAAIDwYACA8DAAcPAwABDwIAJg8CAAoPBAAKDwMADA8BACYPAgAKDwIADA8DAE0PAwBNDwMATQ8DAE0PAwBNDwMAYw8=","v":"BQADASgAAwEiAAMBKAADASIAAwEoAAMBIgADASgAAwEiAAMBKAADASIAAwEoAAMBIgADASgAAwEhAAQBKAADASEABAEoAAMBIQAEAQwABAEXAAQBDAAEAREABAEMAAQBFwAEAQ4AAQESAAoBBgAFAQoAHAECAAEBGAAEAQYABQEKAAoBAwADAQMADQEXAA8BCgAtAQoADwEEADMBCgBGAQ4AQgEOAEIBEABAARQAIAEGAAYBBAAMARQAHgEIAAMBBwAMASAABAEIAAYBCAADAQcAAwEBAAIBJgACAQoABAEKAAMBDAABASYAAgEKAAIBDAADAU0AAwFNAAMBTQADAU0AAwFNAAMBYwA=","fire":[],"ports":[[5,6,0,69,70],[6,49,0,37,73],[56,59,27,39,61],[3,79,17,1,16],[130,65,10,11,38]],"doorInfo":[{"cells":[[5,0,69,70,0],[6,0,69,70,0],[7,0,69,70,0]],"branch":""},{"cells":[[48,0,37,73,0],[49,0,37,73,0],[50,0,37,73,0]],"branch":"","condition":"进公园后，南门首次需万能钥匙"},{"cells":[[59,27,39,61,2]],"branch":""},{"cells":[[79,13,1,16,0],[79,14,1,16,0],[79,15,1,16,0],[79,16,1,16,0],[79,17,1,16,0],[79,18,1,16,0],[79,19,1,16,0],[79,20,1,16,0]],"branch":""},{"cells":[[65,10,11,38,0]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[923,15],[1102,15]],"BQADASgAAwEiAAMBKAADASIAAwEoAAMBIgADASgAAwEiAAMBKAADASIAAwEoAAMBIgADASgAAwEhAAQBKAADASEABAEoAAMBIQAEAQwABAEXAAQBDAAEAREABAEMAAQBFwAEAQ4AAQESAAoBBgAFAQoACAEBABMBAgABARgABAEGAAUBCgAKAQMAAwEDAA0BFwAPAQoAGwEBABEBCgAPAQQAMwEKAEYBDgBCAQ4AQgEQAEABFAAgAQYABgEEAAwBFAAeAQgAAwEHAAwBIAAEAQgABgEIAAMBBwADAQEAAgEmAAIBCgAEAQoAAwEMAAEBJgACAQoAAgEMAAMBTQADAU0AAwFNAAMBTQADAU0AAwFjAA=="]},"inlets":[{"points":[[59,27]],"sources":[[56,39,52]]}],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[86,87],[128,129],[767,768],[887,893],[915,942],[1022,1026],[1053,1064],[1106,1118],[1149,1155],[1224,1229],[87,887],[128,768],[767,927],[893,1053],[915,1155],[939,2139],[942,1022],[945,1025],[1026,1106],[1064,1224],[1118,1438],[1149,1229]],"seams":[],"caps":[[6,86],[49,129],[865,945],[1439,1438],[2219,2139]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,6,86],[1,49,129],[2,2219,2139],[3,1439,1438],[4,865,945]],"arrivals":[[86,86],[129,129],[945,945],[1358,1358],[2219,2139]],"gates":[]},{"lines":[[86,87],[128,129],[767,768],[887,893],[924,942],[995,1004],[1022,1026],[1053,1064],[1106,1118],[1149,1155],[1224,1229],[87,887],[128,768],[767,927],[893,1053],[924,1004],[939,2139],[942,1022],[945,1025],[995,1155],[1026,1106],[1064,1224],[1118,1438],[1149,1229]],"seams":[],"caps":[[6,86],[49,129],[865,945],[1439,1438],[2219,2139]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,6,86],[1,49,129],[2,2219,2139],[3,1439,1438],[4,865,945]],"arrivals":[[86,86],[129,129],[945,945],[1358,1358],[2219,2139]],"gates":[]}]}},
"5": {"n":"路德维希市街 · 西区","w":102,"h":72,"g":"AwAIDwEAIQ8EABMPAgAXDwEACA8DAAgPAQAhDwQAEw8CABcPAQAIDwMACA8BACEPBAAEDwcACA8CABcPAQATDwEAEw8DAAcPCAAEDwEAAQ8CAAsPAgAXDwEAEw8BABMPAwAHDwgABw8BAAsPAgAGDwsABg8BABMPAQATDwMABA8PAAMPAQAGDwgABg8KAAYPAQATDwEAEw8DAAgPCQABDwEAAw8BAAoPBQAEDwQAAQ8GAAYPAQATDwEABw8DAAkPAwAIDwgABg8BAAMPAwAEDwUABA8DAAEPAQABDwUABg8BABoPBQAIDwEACg8IAAYPBQAKDwEABA8DAAEPAQABDwUABg8BABcPDAAEDwEACg8IAAYPBQAKDxAABg8BABcPDAAEDwEACg8IABUPDwACDwMAAg8BABcPCgARDwcAFw8CAAEPDAAGDwEAFw8CAAEPBQABDwEAEQ8HABcPAgADDwgAAQ8BAAYPAQAXDwkAEg8HABcPAwABDwoABw8BAAgPAQAKDwEABg8GABIPBwAEDwQAEg8MAAYPAQoICAcABA8BAAYPBgASDwcABA8EABIPDAAGDwECAQQEDwECAgALDwEABg8GABIPBwAEDwQAEg8MABoPAQAGDwcABw89ABQPAQAGD0sAAQ8BAAEPBAABDwEACw8BAAYPCAAGD0QADQ8BAAYPBAAKDwUAAQ8SAAUPBgANDwoAAw8HAA0PAQAIDwEADQ8CAAMPEQAFDwYAEQ8FAAIPAQABDwcAAQ8BAAsPAQAIDwEAFQ8IAAMPAwAFDwYAEQ8CAAMPAQoGCAEMAwACDwEABQ8BAAQPCwAUDwgADg8BABMPAgADDwECAQQBDwECAQQCDwEGAwACDwEACg8LABQPCAAODwEAHA8BBgEPAQ4BDwMAAQ8CAAgPDQALDwEACA8IAA4PAQATDwIACA8BAAIPAwABDwIACA8DAAEPAQACDwEAAQ8EABQPCAAGDwsAEQ8CAAgPBAABCgMIAQAIDwUAAg8GAAQPAQAPDwgABg8NAAQPAwAUDwEKAQgEAAkPGQAIDwgABg8NAAQPAQABDwEAIw8PAAIPBgABDwEACA8IAAYPDQAPDwEAAw8BABYPBQAEDwYAAg8IAAgPCAAGDw0AGw8CABEPAQAEDwYABg8EAAgPCAAGDw0ABw8EABAPBAAUDwYABg8EAAgPCAAGDw4AGw8DABQPBgAGDwQACA8IAAYPEQAaDwIAEw8GAAYPBAAIDwgABg8UABcPAgATDwYACQ8BAAgPCAAGDxQAFw8DABIPBAALDxEABg8IAAIPAQACDwEAAg8EABcPAQABDwEAEg8EABQPCAAGDwgAAg8BAAIPAQACDwcAFA8BAAEPAQAKDwEABw8EAAsPAwAGDwgABg8XABYPAQAFDxEAFA8IAAYPFwAcDxEAIg8BAAEPFQAcDxYABg8tACsPCgACDw8ACg8dACQPHgAGDxoAAg8CACQPCAABDxcABQ8ZAAIPAgAkDwcAAw8RAAoPGQACDwIAJA8HAAQPAgABDw8ABQ8DAAEPDgAEDwIAAQ8DAAIPAgAkDwgAAg8CABsPDQAEDwEAAw8CAAIPAgAcDwYAAg8IABIPBAAIDwQAAg8IAAQPAQADDwIAAg8EACIPCQAPDwYACA8EAAIPCAAEDwEAAw8CAAIPBAAiDwkABw8BAAEPAQAFDwMAAg8BAAgPAwAKDwEABA8BAAMPAgACDwEAAg8FAB4PAgAEDwMABw8DAAQPAwADDwEAAw8BAA8PAQABDwEABA8BAAMPAgACDwEAAg8BACAPBAAEDwMABg8FAAEPBAABDwMAAw8CAA8PAQABDwEABA8BAAMPBQACDwEAIA8EAAQPAwAGDwIAAQ8CAAEPAQAFDwMAAQ8EAA4PAQABDwEABA8BAAMPBQACDwEAIA8EAAQPAwAGDwEAAQ8CAAIPAgABDwQAAg8DAAEPAQANDwQABA8GAAIPAQACDwEADw8VAAQPBwACDwEAAQ8CAAMPBQADDwEAAQ8BAAEPAgAGDwIABA8EAAQPBgACDwEAAg8BAAYPAgAHDyAAAg8BAAEPAQADDwUAAw8BAAIPAQACDwEABg8CAAQPBAAEDwEAAw8BAAQPAwAGDwIABw8gAAIPAQABDwEAAQ8CAAEPBAACDwIAAQ8FAAIPAQAJDwQADQ8DAAMPAQACDwIABw8KAAEPFQACDwMAAQ8BAAIPBAABDwIAAg8BAAEPAwACDwQABg8EAA0PAgAHDwIACw8FAAMPDwAEDwEAAg8CAAIPBAABDwMAAw8CAAEPAwAGDwoADQ8CAAcPAgAPDwEAAw8BAAQPCgAEDwEAAg8CAAMPAwABDwMAAg8DAAEPAwAGDwcAAQ8CAAgPAQAEDwIABw8BABAPAQADDwEABA8GAAsPAgADDwIAAQ8CAAEPAgABDwEAAQ8BAAIPAgAGDwIAAg8CAAMPAQAIDwcAGA8BAAMPAQAVDwIAAw8DAAQPAQADDwEAAg8CAAoPAgAMDwcAGA8BABkPBAABDwQAAw8BAAMPAgABDwEACw8CAAMPDQAbDwEAGg8BAAEPAwACDwIAAQ8CAAIPAQABDwEACQ8CAAcPDQA2DwEAAg8CAAMPAgAEDwEAAQ8BAAkPAQAJDwQAAw8FADYPAQAEDwMAAg8DAAEPAQABDwEABQ8FAAMPAgADDwQABQ8EADYPAgACDwIAAg8CAAMPAwABDwIAAw8GAAIPCAAGDwQANw8BAAEPAgADDwEABA8BAAEPAQACDwIAAg8BAAMPDQAFDwQANQ8BAAEPAgAEDwEAAQ8BAAMPAQABDwIAAQ8CAAcPDAAFDwEAOA8BAAIPAQAEDwEAAg8BAAIPAgABDwQADQ8DAAgPAQA4DwEAAg8CAAMPAQACDwIAAg8BAAEPAQACDwEADQ8DAB8P","v":"LQAEARMAAgFNAAQBEwACAU0ABAETAAIBSQAIARMAAgFJAAgBEwACAQYACwE1AA8BCgAIAQYACgE5AAkBAQABAQ4ABQEEAAQBAQAGASIAAwEUAAgBEQAFAQQAAwEBAAEBAQAFASEABQETAAgBFQABAQQAAwEBAAEBAQAFAR4ADAEPAAgBFQAQAR4ADAEPAAgBFQAPAR8ACgERAAcBFwACAQEADAEeAAIBAQAFAQEAAQERAAcBFwACAQMACAEBAAEBHgAJARIABwEXAAMBAQAKARsAAQEGAAYBEgAHAQQABAESAAwBGgABAQYABgESAAcBBAAEARIADAEaAAEBBgAGARIABwEEAAQBEgAMARoAAQEGAAcBBwA9ARQAAQEGAEsBAQABAQEABAENAAEBBgAIAQYARAENAAEBBgAEAQoABQEBABIBBQAGAQ0ACgEDAAcBDQABAQgAAQENAAIBAwARAQUABgERAAUBBAAHAQ0AAQEIAAEBFQAIAQMAAwEFAAYBEQACAQsAAwENAAsBFAAIAQ4AAQETAAIBCwADAQ0ACwEUAAgBDgABASAAAwELAA0BFAAIAQ4AAQEdAAEBAgADAQsAAwEBAAEBAgABAQEABAEUAAgBBgALARsABAENAAUBAgAGAQQAAQEPAAgBBgANASoAGQEIAAgBBgANASoADwECAAYBAQABAQgACAEGAA0BKgAFAQQABgECAAgBCAAIAQYADQEuAAEBBAAGAQYABAEIAAgBBgANATMABgEGAAQBCAAIAQYADgEyAAYBBgAEAQgACAEGABEBLwAGAQYABAEIAAgBBgAUASwABgEJAAEBCAAIAQYAFAEsAAQBCwARAQYACAECAAEBAgABAQIABAEsAAQBFAAIAQYACAECAAEBAgABAQIABwEhAAEBBwAEARQACAEGABcBHAARARQACAEGABcBHAARASIAAQEBABUBHAAWAQYALQErAAoBAgAPAQoAHQEkAB4BBgAaAQIAAgEkAAgBAQAXAQUAGQECAAIBJAAHAQMAEQEKABkBAgACASQABwEEAAIBAQAPAQkADgEEAAIBAQADAQIAAgEkAAgBAgACARsADQEEAAEBAwACAQIAAgEkAAgBHgAEAQIACAEEAAEBAwACAQIABAEiAAkBHQAEAQIACAEEAAEBAwACAQIABAEiAAkBHQADAQoAAQEEAAEBAwACAQIAAQECAAUBHgACAQQAAwEoAAEBAQABAQQAAQEDAAIBAgABAQIAAQEgAAQBBAADASgAAQEBAAEBBAABAQMABQECAAEBIAAEAQQAAwEoAAEBAQABAQQAAQEDAAUBAgABASAABAEEAAMBJwAEAQQABgECAAEBAgABAQ8AFQEEAAcBIwAEAQQABgECAAEBAgABAQ8AIAEjAAQBBAABAQMAAQEEAAMBDwAgASMABAENAAMBDwAKAQEAFQEjAAQBDQACARQABQEDAA8BBAABAR0ACgENAAIBGAABAQMAAQEEAAoBBAABAR0ABwEBAAIBCAABAQQAAgEYAAEBAwABAQQABgEmAAIBAgACAQMAAQEIAAcBGAABAQMAAQE0AAIBDAAHARgAAQE4AAIBAwANARsAAQE0AAIBBwANAVAAAQEJAAQBAwAFAUwABQEDAAIBAwAEAQUABAFMAAYBAgAIAQYABAFMAAEBAwANAQUABAFRAAwBBQABAVoAAwEIAAEBWgADAR8A","fire":[],"ports":[[12,20,7,14,23],[166,10,38,11,18],[56,46,39,23,1],[2,47,0,31,63],[2,69,0,58,63],[58,0,57,78,27],[4,69,71,6,1]],"doorInfo":[{"cells":[[20,7,14,23,8]],"branch":""},{"cells":[[10,38,11,18,8]],"branch":""},{"cells":[[42,39,23,1,0],[43,39,23,1,0],[44,39,23,1,0],[45,39,23,1,0],[46,39,23,1,0],[47,39,23,1,0],[48,39,23,1,0],[49,39,23,1,0]],"branch":""},{"cells":[[45,0,31,63,0],[46,0,31,63,0],[47,0,31,63,0],[48,0,31,63,0]],"branch":""},{"cells":[[68,0,58,63,0],[69,0,58,63,0]],"branch":""},{"cells":[[0,55,78,27,0],[0,56,78,27,0],[0,57,78,27,0],[0,58,78,27,0]],"branch":""},{"cells":[[68,71,6,1,0],[69,71,6,1,0],[70,71,6,1,0]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[451,15],[2718,15],[3398,15],[5741,15]],"LQAEARMAAgFNAAQBEwACAU0ABAETAAIBSQAIARMAAgFJAAIBAQAFARMAAgEGAAsBNQAPAQoACAEGAAoBOQAJAQEAAQEOAAUBBAAEAQEABgEiAAMBFAAIAREABQEEAAMBAQABAQEABQEhAAUBEwAIARUAAQEEAAMBAQABAQEABQEeAAwBDwAIARUAEAEeAAwBDwAIARUADwEfAAoBEQAHARcAAgEBAAwBHgACAQEABQEBAAEBEQAHARcAAgEDAAgBAQABAR4ACQESAAcBFwADAQEACgEbAAEBBgAGARIABwEEAAQBEgAMARoAAQEGAAYBEgAHAQQABAESAAwBGgABAQYABgESAAcBBAAEARIADAEaAAEBBgAHAQcAPQEUAAEBBgBLAQEAAQEBAAQBDQABAQYACAEGAEQBDQABAQYABAEKAAUBAQASAQUABgENAAoBAwAHAQ0AAQEIAAEBDQACAQMAEQEFAAYBEQAFAQQABwENAAEBCAABARUACAEDAAMBBQAGAREAAgELAAMBDQALARQACAEOAAEBEwACAQsAAwENAAsBFAAIAQ4AAQEgAAMBCwANARQACAEOAAEBHQABAQIAAwELAAMBAQABAQIAAQEBAAQBFAAIAQYACgEcAAQBDQAFAQIABgEEAAEBDwAIAQYADQEqABkBCAAIAQYADQEqAA8BAgAGAQEAAQEIAAgBBgANASoABQEEAAYBAgAIAQgACAEGAA0BLgABAQQABgEGAAQBCAAIAQYADQEzAAYBBgAEAQgACAEGAA4BMgAGAQYAAgEBAAEBCAAIAQYAEQEvAAYBBgAEAQgACAEGABQBLAAGAQkAAQEIAAgBBgAUASwABAELABEBBgAIAQIAAQECAAEBAgAEASwABAEUAAgBBgAIAQIAAQECAAEBAgAHASEAAQEHAAQBFAAIAQYAFwEcABEBFAAIAQYAFwEcABEBIgABAQEAFQEcABYBBgAtASsACgECAA8BCgAdASQAHgEGABoBAgACASQACAEBABcBBQAZAQIAAgEkAAcBAwARAQoAGQECAAIBJAAHAQQAAgEBAA8BCQAOAQQAAgEBAAMBAgACASQACAECAAIBGwANAQQAAQEDAAIBAgACASQACAEeAAQBAgAIAQQAAQEDAAIBAgAEASIACQEdAAQBAgAIAQQAAQEDAAIBAgAEASIACQEdAAMBCgABAQQAAQEDAAIBAgABAQIABQEeAAIBBAADASgAAQEBAAEBBAABAQMAAgECAAEBAgABASAABAEEAAMBKAABAQEAAQEEAAEBAwAFAQIAAQEgAAQBBAADASgAAQEBAAEBBAABAQMABQECAAEBIAAEAQQAAwEnAAQBBAAGAQIAAQECAAEBDwAVAQQABwEjAAQBBAAGAQIAAQECAAEBDwAdAQEAAgEjAAQBBAABAQMAAQEEAAMBDwAgASMABAENAAMBDwAKAQEAFQEjAAQBDQACARQABQEDAA8BBAABAR0ACgENAAIBGAABAQMAAQEEAAoBBAABAR0ABwEBAAIBCAABAQQAAgEYAAEBAwABAQQABgEmAAIBAgACAQMAAQEIAAcBGAABAQMAAQE0AAIBDAAHARgAAQE4AAIBAwANARsAAQE0AAIBBwANAVAAAQEJAAQBAwAFAUwABQEDAAIBAwAEAQUABAFMAAYBAgAIAQYABAFMAAEBAwANAQUABAFRAAwBBQABAVoAAwEIAAEBWgADAR8A"]},"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[147,149],[170,171],[579,580],[682,683],[989,995],[1402,1403],[1503,1504],[1779,1809],[1856,1881],[2364,2366],[2716,2718],[2820,2822],[2874,2889],[3332,3333],[3435,3438],[3540,3543],[3705,3717],[3849,3851],[3921,3922],[3988,3997],[4361,4368],[4980,4982],[5321,5323],[5611,5627],[5796,5798],[6301,6306],[6497,6505],[6802,6803],[6903,6904],[147,3921],[171,579],[580,682],[683,989],[734,2366],[995,1403],[1402,1504],[1503,1809],[1798,2716],[2364,3996],[2718,2820],[2822,3332],[2889,3705],[3333,3435],[3438,3540],[3543,3849],[3851,4361],[3997,5323],[4368,4980],[4982,5798],[5321,5627],[5611,5815],[5796,6306],[6301,6505],[6497,6803],[6802,6904],[6903,7209]],"seams":[],"caps":[[46,148],[47,149],[69,171],[3886,3988],[4024,3922],[5814,5815],[7311,7209]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,734,734],[1,3886,3988],[2,4024,3922],[3,46,148],[3,47,149],[4,69,171],[5,5814,5815],[6,7311,7209]],"arrivals":[[148,148],[170,170],[734,734],[3921,3921],[3988,3988],[5713,5713],[7209,7209]],"gates":[2410]},{"lines":[[147,149],[170,171],[579,580],[682,683],[989,995],[1402,1403],[1503,1504],[1779,1809],[1856,1881],[2364,2366],[2716,2717],[2819,2822],[2874,2889],[3332,3333],[3435,3438],[3540,3543],[3705,3717],[3849,3851],[3921,3922],[3988,3997],[4361,4368],[4980,4982],[5321,5323],[5611,5627],[5796,5798],[6301,6306],[6497,6505],[6802,6803],[6903,6904],[147,3921],[171,579],[580,682],[683,989],[734,2366],[995,1403],[1402,1504],[1503,1809],[1798,2716],[2364,3996],[2717,2819],[2822,3332],[2889,3705],[3333,3435],[3438,3540],[3543,3849],[3851,4361],[3997,5323],[4368,4980],[4982,5798],[5321,5627],[5611,5815],[5796,6306],[6301,6505],[6497,6803],[6802,6904],[6903,7209]],"seams":[],"caps":[[46,148],[47,149],[69,171],[3886,3988],[4024,3922],[5814,5815],[7311,7209]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,734,734],[1,3886,3988],[2,4024,3922],[3,46,148],[3,47,149],[4,69,171],[5,5814,5815],[6,7311,7209]],"arrivals":[[148,148],[170,170],[734,734],[3921,3921],[3988,3988],[5713,5713],[7209,7209]],"gates":[2410]}]},"gateNotes":[[64,23,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"]]},
"6": {"n":"雾之公园","w":75,"h":75,"g":"DgAYDwMAEQ8eABkPAwARDx0AGg8DABEPMAACD00AAQ8HAAEPMQACDxoAAg8CAAIPMgACD0QAAQ8HAAEPQgABD2YAAg9CAAIPhwABDwcAAg8GAAEPPgABDwcAAQ8FAAIPGwACDxAAAg8yAAIPFAABDxQAAQ8UAAEPFwACDwQAAQ8QAAIPRgABD20AAQ8NAAIPBAABDwQAAQ8QAAIPOwABDyIAAQ8GAAEPCAACD2sAAQ8KAAIPLAABDwkAAQ8OAAEPaQABDwgAAQ8dAAEPCAACDxAAAg8xAAIPDgACDwMAAQ8mAAIPFgABDycAAQ8PAAEPIQABDx8AAQ8kAAEPGgABDwgAAQ83AAEPAwACDwkAAg8TAAEPEAABDy0AAg9PAAEPDgABDxMAAg9DAAIPdAABDwUAAQ8LAAEPGQACDywAAQ8LAAEPDAABD3MAAg8MAAIPQQACDw4AAQ8IAAEPDAACDwcAAQ8vAAEPDgABDywAAQ8uAAIPFgACDwwAAQ8CAAIPGAABDygAAQ8LAAEPDQACD00AAQ8pAAIPMAACDxQAAQ8UAAIPBgABDxQAAQ8NAAIPGAABDxsAAQ8NAAEPFgABDy0AAQ8qAAEPIQABDwEAAQ8LAAEPQQADDwcAAg8YAAEPBAABDwsAAQ8CAAEPNAABDwEAAw8pAAEPGAABDwEAAQ83AAEPCwACDwoAAQ8CAAEPBAABDzQAAQ8QAAEPEQACDwUAAQ8HAAEPDQACDwYAAQ8gAAEPsQABDxcAAQ8mAAIPAgABDxMAAQ8RAAIPIwABDwIAAQ8lAAIPAwABDxwAAQ8TAAEPBAABDwgAAQ8dAAIPDAABDyAAAQ8kAAIPRAABD1kAAQ8JAAEPAwABDwYAAg8EAAEPgQACDwEAAQoBDAEAAQoBDAQAAQ9BAAEGAQ8BAAEPAQYrAAEKGggBBAEPAQABDwECEggBDBgAGw8BBgMAAQYSDxkAGw8BBgMAAQYRDxoAGw8BBgMAAQYRDxIA","v":"DgEYAAMBEQAeARkAAwERAB0BGgADAREAMAECAE0BAQAHAQEAMQECABoBAgACAQIAMgECAEQBAQAHAQEAQgEBAGYBAgBCAQIAhwEBAAcBAgAGAQEAPgEBAAcBAQAFAQIAGwECABABAgAyAQIAFAEBABQBAQAUAQEAFwECAAQBAQAQAQIARgEBAG0BAQANAQIABAEBAAQBAQAQAQIAOwEBACIBAQAGAQEACAECAGsBAQAKAQIALAEBAAkBAQAOAQEAaQEBAAgBAQAdAQEACAECABABAgAxAQIADgECAAMBAQAmAQIAFgEBACcBAQAPAQEAIQEBAB8BAQAkAQEAGgEBAAgBAQA3AQEAAwECAAkBAgATAQEAEAEBAC0BAgBPAQEADgEBABMBAgBDAQIAdAEBAAUBAQALAQEAGQECACwBAQALAQEADAEBAHMBAgAMAQIAQQECAA4BAQAIAQEADAECAAcBAQAvAQEADgEBACwBAQAuAQIAFgECAAwBAQACAQIAGAEBACgBAQALAQEADQECAE0BAQApAQIAMAECABQBAQAUAQIABgEBABQBAQANAQIAGAEBABsBAQANAQEAFgEBAC0BAQAqAQEAIQEBAAEBAQALAQEAQQEDAAcBAgAYAQEABAEBAAsBAQACAQEANAEBAAEBAwApAQEAGAEBAAEBAQA3AQEACwECAAoBAQACAQEABAEBADQBAQAQAQEAEQECAAUBAQAHAQEADQECAAYBAQAgAQEAsQEBABcBAQAmAQIAAgEBABMBAQARAQIAIwEBAAIBAQAlAQIAAwEBABwBAQATAQEABAEBAAgBAQAdAQIADAEBACABAQAkAQIARAEBAFkBAQAJAQEAAwEBAAYBAgAEAQEAgQECAAEBAgAHAQEAQQECAAEBAQAsAR0AAQEBACwBHAAEARIAGQEcAAQBEQAaARwABAERABIB","fire":[[37,66]],"ports":[[4,37,74,49,1],[8,39,0,36,71]],"doorInfo":[{"cells":[[36,74,49,1,2],[37,74,49,1,2],[38,74,49,1,2]],"branch":""},{"cells":[[38,0,36,71,8],[39,0,36,71,8],[40,0,36,71,8]],"branch":""}],"falls":[],"fogReturn":{"cells":[254,270,329,345,404,420,479,495,550,551,552,553,554,570,625,645,700,720,775,795,850,868,869,870,925,943,995,996,997,998,999,1000,1014,1015,1016,1018,1068,1069,1089,1143,1158,1159,1160,1161,1162,1163,1164,1218,1231,1232,1293,1306,1365,1366,1367,1368,1381,1425,1426,1427,1428,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1452,1453,1454,1455,1456,1500,1527,1556,1557,1558,1559,1561,1562,1563,1564,1565,1566,1567,1568,1571,1572,1573,1574,1602,1631,1677,1679,1680,1681,1706,1756,1781,1831,1856,1906,1931,1981,1982,1985,1986,1987,1988,2006,2007,2008,2009,2010,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2045,2046,2047,2048,2049,2063,2064,2065,2066,2085,2086,2106,2124,2141,2142,2161,2162,2163,2164,2175,2176,2177,2178,2179,2180,2181,2199,2217,2218,2219,2220,2239,2249,2250,2274,2295,2314,2315,2316,2317,2319,2320,2321,2324,2349,2370,2424,2445,2446,2447,2448,2449,2450,2499,2525,2526,2527,2574,2575,2576,2604,2605,2606,2607,2608,2609,2651,2652,2653,2654,2655,2656,2684,2731,2759,2806,2807,2808,2809,2811,2834,2836,2837,2838,2886,2887,2888,2889,2913,2964,2988,3039,3063,3114,3138,3189,3198,3199,3200,3201,3202,3203,3213,3214,3215,3216,3217,3264,3273,3278,3292,3339,3347,3348,3353,3370,3375,3376,3377,3378,3379,3380,3381,3382,3383,3414,3422,3428,3429,3430,3431,3445,3446,3448,3449,3458,3497,3506,3533,3566,3567,3568,3569,3570,3571,3572,3581,3608,3656,3657,3658,3683,3684,3685,3686,3733,3761,3808,3809,3810,3811,3812,3836,3843,3844,3845,3846,3847,3887,3911,3918,3922,3962,3986,3987,3988,3989,3990,3991,3992,3993,3997,4027,4029,4033,4034,4037,4038,4039,4040,4041,4042,4043,4072,4073,4074,4075,4100,4109,4118,4125,4126,4127,4128,4129,4150,4151,4152,4153,4154,4155,4158,4166,4167,4168,4171,4172,4173,4174,4193,4194,4199,4204,4230,4233,4234,4235,4236,4237,4238,4239,4240,4241,4269,4270,4271,4273,4274,4279,4334,4354,4408,4409,4429,4483,4504,4505,4506,4507,4508,4509,4510,4511,4512,4513,4514,4515,4516,4517,4518,4557,4558,4593,4628,4629,4632,4668,4669,4671,4672,4703,4747,4748,4777,4778,4823,4824,4825,4826,4827,4828,4829,4830,4844,4845,4846,4847,4848,4849,4850,4905,4906,4918,4919,4981,4993,5056,5057,5058,5066,5067,5068,5133,5134,5140,5141],"point":[37,64]},"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[4105,15]],"DgEYAAMBEQAeARkAAwERAB0BGgADAREAMAECAE0BAQAHAQEAMQECABoBAgACAQIAMgECAEQBAQAHAQEAQgEBAGYBAgBCAQIAhwEBAAcBAgAGAQEAPgEBAAcBAQAFAQIAGwECABABAgAyAQIAFAEBABQBAQAUAQEAFwECAAQBAQAQAQIARgEBAG0BAQANAQIABAEBAAQBAQAQAQIAOwEBACIBAQAGAQEACAECAGsBAQAKAQIALAEBAAkBAQAOAQEAaQEBAAgBAQAdAQEACAECABABAgAxAQIADgECAAMBAQAmAQIAFgEBACcBAQAPAQEAIQEBAB8BAQAkAQEAGgEBAAgBAQA3AQEAAwECAAkBAgATAQEAEAEBAC0BAgBPAQEADgEBABMBAgBDAQIAdAEBAAUBAQALAQEAGQECACwBAQALAQEADAEBAHMBAgAMAQIAQQECAA4BAQAIAQEADAECAAcBAQAvAQEADgEBACwBAQAuAQIAFgECAAwBAQACAQIAGAEBACgBAQALAQEADQECAE0BAQApAQIAMAECABQBAQAUAQIABgEBABQBAQANAQIAGAEBABsBAQANAQEAFgEBAC0BAQAqAQEAIQEBAAEBAQALAQEAQQEDAAcBAgAYAQEABAEBAAsBAQACAQEANAEBAAEBAwApAQEAGAEBAAEBAQADAQEAMwEBAAsBAgAKAQEAAgEBAAQBAQA0AQEAEAEBABEBAgAFAQEABwEBAA0BAgAGAQEAIAEBALEBAQAXAQEAJgECAAIBAQATAQEAEQECACMBAQACAQEAJQECAAMBAQAcAQEAEwEBAAQBAQAIAQEAHQECAAwBAQAgAQEAJAECAEQBAQBZAQEACQEBAAMBAQAGAQIABAEBAIEBAgABAQIABwEBAEEBAgABAQEALAEdAAEBAQAsARwABAESABkBHAAEAREAGgEcAAQBEQASAQ=="]},"guideSites":[[20,52,"柴郡猫的长椅","6/51","进公园后找南侧篝火，向左去长椅。先和猫交谈再去市街上层。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[113,114],[258,263],[331,333],[626,631],[1751,1754],[1979,1980],[2055,2062],[2137,2140],[2215,2216],[2291,2294],[2519,2524],[2599,2601],[2676,2683],[2908,2912],[3287,3291],[3366,3367],[3442,3444],[3450,3457],[3519,3524],[3757,3760],[3994,3996],[4060,4069],[4146,4149],[4224,4229],[4304,4305],[4380,4386],[4911,4912],[5061,5062],[113,263],[258,333],[331,631],[626,1751],[1754,1979],[1980,2055],[2062,2137],[2140,2215],[2216,2291],[2294,2519],[2524,2599],[2601,2676],[2683,2908],[2912,3287],[3291,3366],[3367,3442],[3444,3519],[3457,3757],[3760,4060],[3994,4069],[3996,4146],[4149,4224],[4229,4304],[4305,4380],[4386,5061],[5062,5512]],"seams":[[3450,3524]],"caps":[[39,114],[3920,3995],[4987,4912],[5587,5512]],"jumps":[],"fires":[[4987,4912]],"sites":[[3920,3995]],"destinations":[[0,5587,5512],[1,39,114]],"arrivals":[[114,114],[5512,5512]],"gates":[5362]}]},"gateNotes":[[37,71,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"]]},
"8": {"n":"市街上层 · 街区","w":50,"h":73,"g":"CA8CADAPAgAsDwYAMA8CACIPAQ4CDwEOCg8CACIPAQYCDwEGCg8CACIPAQICCAEECg8CADAPAgAwDwIAGg8BCgIIAQwDDwEKAQwBCgQICA8CABoPAQICAAEEAQ8BAAEPAQIBBAECBAAIDwIAGg8BAgIAAQQDAAECAQQBAgQACA8CAAsPAQoGCAEMCQ8BAgEEAwAPDwEAHw8DAA8PAQAfDwMADw8BAAMPAQoBCAEMGQ8DAA8PAQAfDwMADw8BAB8PAwAPDwEAHw8BABEPAwAMDwEAAg8BAA0PAQASDwIADQ8DAA0PAQASDwIABw8LAAsPAQASDwIABA8SAAcPAgARDwIAAw8GAAYPEQAQDwIAAw8FAAcPAwANDwEAEA8HAAoPAwANDwEAEA8EAA8PAQAMDwMADw8DABAPAQAMDwMADw8DABAPAQAMDwEAAQoBCAEMDg8DABAPAQALDwIAAQIBAAEEDw8CAAsPAgADDwEACg8CAAEKAgABBA8PAgALDwYACQ8CAAgPAgAKDwIADg8DAAkPAgAUDwIADw8BAAoPAQAVDwIADw8BAAkPAgAVDwEAEA8CAAcPAgAVDwIAEA8CAAcPAgAVDwIADw8DAAcPAQAWDwIADw8DAAcPAQAWDwIADw8DAAcPAQAWDwMACw8FAAYPAwAWDxwAGQ8QAAYPAwAZDw8ACQ8BABwPBwABDwMACg8BAB8PAwADDwIACg8BAB8PBAABDwIACw8BAAQPAQAbDwYACw8BAAQPAQAFDwEKAggTDwcACg8BAAQPAQAFDwECAgANDwEKAQgBDAUPCQAGDwMAAg8BAAUPAQICAA0PAQIBAAEEBw8CAAsPCgABDwECAgANDwECAQABBAcPAgALDwsAAQYBCgEIFw8CAAsPAwAHDwEKAQgCABAPAgAFDwIADA8BAB8PCAACDwEABw8BACMPCQAFDwEAMQ8BADAPAwAvDwMALw8DAC8PAwAjDwIABw8BAAEPBAAjDwMABg8GACMPAwAGDwYALA8DAAEPAgAsDwYALA8GAC4PAwAvDwMALw8DAC8PAwAvDwMALw8DAC8PAwAMDw==","v":"CAACATAAAgEsAAYBMAACATAAAgEwAAIBMAACATAAAgEwAAIBMAACAR8AAQEQAAIBHgADAQ8AAgEeAAMBDwABAR8AAwEPAAEBHwADAQ8AAQEfAAMBDwABAR8AAwEPAAEBHwADAQ8AAQEfAAEBEQADAQ8AAQENAAEBEgACAQ0AAwENAAEBEgACAQcACwELAAEBEgACAQQAEgEHAAIBEQACAQMABgEGABEBEAACAQMABQEHAAMBDQABARAABwEKAAMBDQABARAABAEPAAEBDAADAQ8AAwEQAAEBDAADAQ8AAwEQAAEBDAABAREAAwEQAAEBCwACARIAAgELAAIBAwABAQoAAgETAAIBCwAGAQkAAgEUAAIBDgADAQkAAgEUAAIBDwABAQoAAQEVAAIBDwABAQkAAgEVAAEBEAACAQcAAgEVAAIBEAACAQcAAgEVAAIBDwADAQcAAQEWAAIBDwADAQcAAQEWAAIBDwADAQcAAQEWAAMBCwAFAQYAAwEWABwBGQAQAQYAAwEZAA8BCQABARwABwEBAAMBCgABAR8AAwEDAAIBCgABAR8ABAEBAAIBCwABAQQAAQEbAAYBCwABAQQAAQEbAAcBCgABAQQAAQEdAAkBBgADAQIAAQEfAAIBCwAKARsAAgELAAsBGgACAQsAAwEiAAIBDAABAR8ACAECAAEBBwABASMACQEFAAEBMQABATAAAwEvAAMBLwADAS8AAwEsAAEBAQAEASwABgEsAAYBLAADAQEAAgEsAAYBLAAGAS4AAwEvAAMBLwADAS8AAwEvAAMBLwADAS8AAwEMAA==","fire":[],"ports":[[6,36,72,39,1],[153,9,0,11,48],[151,41,10,14,43]],"doorInfo":[{"cells":[[35,72,39,1,2],[36,72,39,1,2],[37,72,39,1,2]],"branch":""},{"cells":[[8,0,11,48,8],[9,0,11,48,8]],"branch":""},{"cells":[[41,10,14,43,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1538,15]],"CAACATAAAgEsAAYBMAACATAAAgEwAAIBMAACATAAAgEwAAIBMAACAR8AAQEQAAIBHgADAQ8AAgEeAAMBDwABAR8AAwEPAAEBHwADAQ8AAQEfAAMBDwABAR8AAwEPAAEBHwADAQ8AAQEfAAEBEQADAQ8AAQENAAEBEgACAQ0AAwENAAEBEgACAQcACwELAAEBEgACAQQAEgEHAAIBEQACAQMABgEGABEBEAACAQMABQEHAAMBDQABARAABwEKAAMBDQABARAABAEPAAEBDAADAQ8AAwEQAAEBDAADAQ8AAwEQAAEBDAABAREAAwEQAAEBCwACARIAAgELAAIBAwABAQoAAgETAAIBCwAGAQoAAQEUAAIBDgADAQkAAgEUAAIBDwABAQoAAQEVAAIBDwABAQkAAgEVAAEBEAACAQcAAgEVAAIBEAACAQcAAgEVAAIBDwADAQcAAQEWAAIBDwADAQcAAQEWAAIBDwADAQcAAQEWAAMBCwAFAQYAAwEWABwBGQAQAQYAAwEZAA8BCQABARwABwEBAAMBCgABAR8AAwEDAAIBCgABAR8ABAEBAAIBCwABAQQAAQEbAAYBCwABAQQAAQEbAAcBCgABAQQAAQEdAAkBBgADAQIAAQEfAAIBCwAKARsAAgELAAsBGgACAQsAAwEiAAIBDAABAR8ACAECAAEBBwABASMACQEFAAEBMQABATAAAwEvAAMBLwADAS8AAwEsAAEBAQAEASwABgEsAAYBLAADAQEAAgEsAAYBLAAGAS4AAwEvAAMBLwADAS8AAwEvAAMBLwADAS8AAwEMAA=="]},"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[58,59],[540,541],[908,910],[1065,1082],[1090,1091],[1114,1115],[1132,1140],[1141,1142],[1210,1214],[1291,1292],[1440,1441],[1489,1490],[1538,1539],[1687,1688],[1736,1737],[2436,2437],[3236,3237],[58,908],[540,1140],[910,1210],[1065,1115],[1082,1132],[1091,1141],[1114,1214],[1142,1292],[1291,1441],[1440,1490],[1489,1539],[1538,1688],[1687,1737],[1736,2436],[2437,3237],[3236,3586]],"seams":[],"caps":[[9,59],[3636,3586]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3636,3586],[1,9,59],[2,541,541]],"arrivals":[[58,58],[541,541],[3586,3586]],"gates":[]},{"lines":[[58,59],[540,541],[908,910],[1065,1082],[1090,1091],[1114,1115],[1132,1140],[1141,1142],[1210,1214],[1291,1292],[1440,1441],[1489,1490],[1588,1589],[1687,1688],[1736,1737],[2436,2437],[3236,3237],[58,908],[540,1140],[910,1210],[1065,1115],[1082,1132],[1091,1141],[1114,1214],[1142,1292],[1291,1441],[1440,1490],[1489,1589],[1588,1688],[1687,1737],[1736,2436],[2437,3237],[3236,3586]],"seams":[],"caps":[[9,59],[3636,3586]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3636,3586],[1,9,59],[2,541,541]],"arrivals":[[58,58],[541,541],[3586,3586]],"gates":[]}]}},
"9": {"n":"牛津学院 · 门外","w":55,"h":90,"g":"/w//D/8P/w//D/8P/w//D/8PIg8CADUPAgA1DwIANQ8CADUPAgA1DwIANQ8CADUPAgA1DwIANQ8CADQPAwAzDwUAGg8BABYPBwAPDwEKAQgJDwEMEw8LAA0PAQYKDwEGBg8BCgIIAQwJDwsADQ8BBgoPAQIBDAUPAQYDDwsABQ8RAAEGAQAKDwECAQwEDwEGAw8LAAUPEQABBgEACw8BBgQPAQYOAAUPEQABBgEACQ8BAAEPAQYDDwEIAQ8BCAEMBQAFDwIABQ8CAAUPCQABCgEEAQAIDwMAAQIBDAIPAQQDDwUAFQ8BCgEMBAABCgIPAgAGDwQAAQ8BAgIIAQQDDwUAFw8EAAMPBAADDwUAAw8BAgEEAw8FABgPAgAEDwoAAQ8CAAIPAQIBBAQPAwAZDwIAAw8OAAIPAQIBBAgAFQ8GAAIPEAABAgEEAQABDwcABg8FAAYPGAADDwECAQ8JAAYPBQAGDxsAAQIBDwIAAQ8yAAECBA8MAAEPAwABDx0AAQoDCAEABA8uAAkPAwABDwEAAQ8BAAEPAQABDwIAAQ8DAAEPAwABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwcACg8rAA0PKAASDxUAIw8RACcPEAAVDwMAFA8HABgPAwAVDwcAHQ8DADQPAwA7DwYAFA8CAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQAMDwkABg8DAAcPEwACDwEACA8LAAQPAwAFDxoABg8xAAUPMgAIDy8AFA8FADMPAwA0DwMAIg8=","v":"/wD/AP8A/wD/AP8A/wD/AP8AIgACATUAAgE1AAIBNQACATUAAgE1AAIBNQACATUAAgE1AAIBNQACATQAAwEzAAUBMQAHAS4ACwEsAAsBIwALAQUAEQEBAAEBFAALAQUAEQEBAAEBEQAOAQUAEQEBAAEBCQABAQkABQEFAAIBBQACAQUACQECAAEBCAADAQgABQEXAAQBAwACAQYABAEIAAUBFwAEAQMABAEDAAUBCAAFARgAAgEEAAoBAQACAQgAAwEZAAIBAwAOAQQACAEVAAYBAgAQAQIAAQEBAAcBBgAFAQYAGAEFAAkBBgAFAQYAGwECAAIBAQAyAQUADAEBAAMBAQAdAQkALgEJAAMBAQABAQEAAQEBAAEBAQACAQEAAwEBAAMBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQAHAQoAKwENACgBEgAVASMAEQEnABABLAAHATAABwGSAAYBFAACAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEMAAkBBgADAQcAEwECAAEBCAALAQQAAwEFABoBBgAxAQUAMgEIAC8BFAAFATMAAwE0AAMBIgA=","fire":[[5,83]],"ports":[[153,19,89,14,3],[9,19,82,19,78],[155,18,66,40,36],[23,49,82,15,11],[150,44,63,9,18],[17,20,41,10,18]],"doorInfo":[{"cells":[[18,89,14,3,2],[19,89,14,3,2],[20,89,14,3,2]],"branch":"","condition":"先击败开膛手杰克"},{"cells":[[19,82,19,78,8]],"branch":"","condition":"装备伊迪丝的戒指"},{"cells":[[18,66,40,36,8]],"branch":""},{"cells":[[49,82,15,11,0]],"branch":""},{"cells":[[44,63,9,18,8]],"branch":""},{"cells":[[20,41,10,18,0]],"branch":""}],"falls":[],"tone":[-68,-68,40,68],"portRules":{"17/20/41":["low","校舍背后的望远镜"]},"inlets":[{"points":[[19,78]],"sources":[[9,19,82]]},{"points":[[20,42]],"sources":[[17,10,6]]}],"guideSites":[[9,81,"小红帽","9/47","在学院门外找她。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[2935,2936],[2991,2992],[3047,3049],[3159,3168],[3504,3509],[3558,3559],[3648,3649],[3657,3668],[3759,3767],[4460,4464],[4519,4521],[4576,4578],[4583,4585],[4591,4614],[4633,4638],[4640,4646],[2330,2935],[2936,2991],[2992,3047],[3049,3159],[3168,3663],[3504,3559],[3558,3668],[3649,4309],[3657,3767],[4460,4515],[4464,4519],[4521,4576],[4530,4640],[4578,4633],[4583,4638],[4584,4859],[4591,4646]],"seams":[],"caps":[[2275,2330],[4529,4530],[4559,4614],[4570,4515],[4914,4859]],"jumps":[],"fires":[[4570,4515]],"sites":[[4464,4464]],"destinations":[[0,4914,4859],[1,4529,4530],[2,3648,3648],[3,4559,4614],[4,3509,3509],[5,2275,2330]],"arrivals":[[2330,2330],[3509,3509],[3648,3648],[4309,4309],[4614,4614],[4859,4859]],"gates":[]},{"lines":[[2935,2936],[2991,2992],[3047,3049],[3159,3168],[3504,3509],[3558,3559],[3648,3649],[3657,3668],[3759,3767],[4460,4464],[4519,4521],[4576,4578],[4583,4585],[4591,4614],[4633,4638],[4640,4646],[2330,2935],[2936,2991],[2992,3047],[3049,3159],[3168,3663],[3504,3559],[3558,3668],[3649,4309],[3657,3767],[4460,4515],[4464,4519],[4521,4576],[4530,4640],[4578,4633],[4583,4638],[4584,4859],[4591,4646]],"seams":[],"caps":[[4529,4530],[4559,4614],[4570,4515],[4914,4859]],"jumps":[],"fires":[[4570,4515]],"sites":[[4464,4464]],"destinations":[[0,4914,4859],[1,4529,4530],[2,3648,3648],[3,4559,4614],[4,3509,3509]],"arrivals":[[2330,2330],[3509,3509],[3648,3648],[4309,4309],[4614,4614],[4859,4859]],"gates":[]}]}},
"10": {"n":"海底升降机","w":40,"h":100,"g":"AwABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBBoPAgAEDwECBgABBAkPFQABDwEAAQIGAAEECw8VAAECBgABBBMPAQoMCAcAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhQACAgBDAEAAQoICBQAAQQIDwEGAQABBggPAQITAAEECQ8BAAkPAQITAAEECA8DAAgPAQITAAEEAw8BAAQPAwACDwEABQ8BAhMAAQQFDwIAAQ8CAAQPAQADDwEAAQITAAEEAQAEDwEAAQ8FAAUPAQABDwECEwABBAIPAQAFDwUAAQ8BAAMPAQABAhMAAQQDDwEAAg8EAAQPAQAEDwECEwABBAIAAg8CAAEPAQABDwMAAw8BAAMPAQITAAEEAQYBAAEPAQACDwEAAQ8DAAEPAQABDwEAAg8CAAECEwABBAcPBAACDwEAAg8BAAIPAQIUAAgIAQwBAAEKCAgdAAEEAQABAiUAAQQBAAECJQABBAEAAQIlAAEEAQABAiUAAQQBAAECJQABBAEAAQIlAAEEAQABAiUAAQQBAAECJgABCEIA","v":"HgACASYAAgEmAAIBJgACASYAAgEmAAIBJgACASYAAgEVABUBAQABARMAFQH/AP8A/wD/AP8A/wD/AP8A/wD/AJMAAQEnAAEBJwABASYAAwElAAMBJQACASUABQEkAAUBIQAEASUAAQEBAAMBJAADASQABAEmAAEBJwABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAScAAQFqAA==","fire":[],"ports":[[125,31,0,4,15],[11,13,97,61,40]],"doorInfo":[{"cells":[[30,0,3,15,0],[31,0,4,15,0]],"branch":""},{"cells":[[13,97,61,40,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[70,71],[334,350],[70,350],[3133,3853]],"seams":[],"caps":[[31,71],[333,334],[3093,3133],[3893,3853]],"jumps":[[3093,333,"lift",3133,334],[333,3093,"lift",334,3133]],"fires":[],"sites":[],"destinations":[[0,31,71],[1,3893,3853]],"arrivals":[[70,70],[71,71],[3853,3853]],"gates":[]}]}},
"11": {"n":"船之墓场 · 东侧","w":70,"h":50,"g":"lA8BAEQPAwBDDwMARA8BAEUPAQBFDwEARQ8BAAIPAgASDwIADA8BABsPAQAEDwYAAQ8DAAYPAQACDxEAIg8GAAIPAQAIDwEAAQ8RAAEPAQAgDwYAAQ8CAAoPEQABDwEAAQ8BAB4PBgAKDwIAAQ8BAAIPDgABDwEAAw8BABsPBwABDwEAAQ8BAAMPAQACDwIAAQ8RAAEPAQACDwEAHA8HAAIPAQADDwEABg8FAAUPBwABDwEABA8BABoPBwAIDwMAEg8BAAEPAQAfDwcACA8BAAEPAgARDwEAAQ8BAAMPAQAbDwgAEQ8FAAYPAQABDwEAAQ8BAAIPAQAYDwEAAQ8IABEPDgAhDwIAEQ8SAAMPAQAdDwIACw8EAAIPEQACDwEAFg8BAAgPAgAKDwYAAQ8EAAcPBQAEDwEAHg8CAAoPAwACDwYABw8CACYPAgAKDwIABQ8EAAcPAgAmDwIACg8CAAYPAwAHDwIABA8BACEPAgAEDwEABQ8CAAYPAwADDwEAAw8CACYPAgASDwMABw8CAAIPAQACDwEAIA8CAAEPAQAIDwIABg8DAAcPAgAiDwEAAw8CAAgPAQAJDwMABw8CAAEPAQAkDwIAEA8FAAcPAgADDwEAIg8CAAQPAQALDwUABw8CACYPAgAKDwEAAg8CAAEPBQAHDwIACg8BABsPAgAMDwEAAw8DAAEPAQADDxEAFQ8BAAUPAgACDwEACA8BAAEPAQAJDxIAGw8CABcPEQAIDwEAEw8CAAoPAgALDxEABQ8BABYPAgALDwMACQ8BAAEPBQAIDwIAEg8BAAkPAgALDwMACQ8BAAMPAgAJDwIAHA8CABcPAQADDwIACQ8CAAoPAQARDwIABQ8BABEPBwAIDwUABw8BAAMPAQANDwIAAw8BABMPBwAHDwcAAg8DAAEPAQABDwEADw8CAAEPAwAkDw0ADA8BAAIPAgApDw0ABQ8MAAgPAQAxDwwAAQ8CAAQPAgAMDwEAGw8BAAgPDAA6DwwAAQ8CAAQPAgA+DwIABA8CACIPBAADDwEABA8BADgPBgAXDwIABA8CACEPBgADDwQAAw8=","v":"lAABAUQAAwFDAAMBRAABAUUAAQFFAAEBRQABAQIAAgESAAIBLQAGAQ0AEQEiAAYBDQARAQEAAQEgAAYBDQARAQEAAQEgAAYBDQABAQIADgEBAAEBHwAHAQ0AEQEBAAEBHwAHAQ0ABQEFAAcBAQABAR8ABwEdAAEBAQABAR8ABwEdAAEBAQABAR8ACAERAAUBBgABAQEAAQEfAAgBEQAOASEAAgERABIBIQACAQsABAECABEBIgACAQoABgEBAAQBBwAFASMAAgEKAAMBAgAGAQcAAgEmAAIBCgACAQUABAEHAAIBJgACAQoAAgEGAAMBBwACASYAAgEKAAIBBgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEAAFAQcAAgEmAAIBEAAFAQcAAgEmAAIBEAAFAQcAAgEKAAEBGwACARAAAwEBAAEBAwARARsAAgEXABIBGwACARcAEQEcAAIBFwARARwAAgEXAAEBAQAFAQgAAgEcAAIBFwABAQMAAgEJAAIBHAACARcAAQEDAAIBCQACAQoAAQERAAIBFwAHAQgABQEHAAEBEQACARcABwEHAAcBAgADAQEAAQEBAAEBDwACASgADQEMAAEBAgACASkADQEFAAwBOgAMAToADAE6AAwB/wANAA==","fire":[[58,40]],"ports":[[10,61,39,13,96],[114,12,8,13,22],[114,32,8,49,22],[13,0,45,43,25],[11,6,42,51,31],[11,51,31,6,42]],"doorInfo":[{"cells":[[61,39,13,96,0]],"branch":""},{"cells":[[11,8,13,22,8],[12,8,13,22,8]],"branch":""},{"cells":[[31,8,49,22,8],[32,8,49,22,8]],"branch":""},{"cells":[[0,43,43,25,4],[0,44,43,25,4],[0,45,43,25,4],[0,46,43,25,4]],"branch":""},{"cells":[[6,42,51,31,2]],"branch":"","activates":"shipShortcut"},{"cells":[[51,31,6,42,2]],"branch":"","mechanism":"shipShortcut"}],"falls":[],"tone":[-34,-34,38,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[934,15]],"lAABAUQAAwFDAAMBRAABAUUAAQFFAAEBRQABAQIAAgESAAIBLQAGAQ0AEQEiAAYBDQARAQEAAQEgAAYBDQARAQEAAQEgAAYBDQABAQIADgEBAAEBHwAHAQ0AEQEBAAEBHwAHAQ0ABQEFAAcBAQABAR8ABwEdAAEBAQABAR8ABwEdAAEBAQABAR8ACAERAAUBBgABAQEAAQEfAAgBEQAOASEAAgERABIBIQACAQsABAECABEBIgACAQoABgEBAAQBBwAFASMAAgEKAAMBAgAGAQcAAgEmAAIBCgACAQUABAEHAAIBJgACAQoAAgEGAAMBBwACASYAAgEKAAIBBgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEgADAQcAAgEmAAIBEAAFAQcAAgEmAAIBEAAFAQcAAgEmAAIBEAAFAQcAAgEKAAEBGwACARAAAwEBAAEBAwARARsAAgEXABIBGwACARcAEQEcAAIBFwARARwAAgEXAAEBAQAFAQgAAgEcAAIBFwABAQMAAgEJAAIBHAACARcAAQEDAAIBCQACAQoAAQERAAIBFwAHAQgABQEHAAEBEQACARcABwEHAAcBAgADAQEAAQEBAAEBDwACASgADQEMAAEBAgACASkADQEFAAwBOgAMAToADAE6AAwB/wANAA=="]},"controls":[[6,42,"shipShortcut"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[639,642],[661,673],[1300,1303],[2280,2291],[2780,2783],[2853,2854],[2924,2931],[3011,3019],[639,3019],[673,1303],[1300,2280],[2290,2780],[2783,2853],[2854,2924],[2859,2929],[2861,2931],[3011,3151]],"seams":[],"caps":[[572,642],[591,661],[592,662],[2221,2291],[2791,2861],[2858,2859],[2946,3016],[3150,3151]],"jumps":[],"fires":[[2858,2859]],"sites":[[2946,3016]],"destinations":[[0,2791,2861],[1,572,642],[2,591,661],[2,592,662],[3,3150,3151],[4,2946,3016],[5,2221,2291]],"arrivals":[[641,641],[661,661],[2221,2291],[2861,2861],[2946,3016],[3081,3081]],"gates":[]}]}},
"12": {"n":"精神病栋 · 前台","w":30,"h":25,"g":"mgABChMIAQwJAAEGEw8BBgkAAQYTDwEGCQABBgUAAQ8DAAEPAwABDwUAAQYJAAEGBQABDwMAAQ8DAAEPBQABBgkAAQYFAAkPBQABBgkAAQYTAAEGCQABBhMAAQYJAAEGEwABBgkAAQYBDxEAAQ8BBgkAAQYTAAEGCQABBgkAAQ8JAAEGCQABBhMAAQYJAAEGEwABBgkAAQYTAAEGCQABBgEPEQABDwEGCQABAggIAQwBAAEKCAgBBBIAAQYBAAEGGwABBgEAAQYbAAEGAQABBg4A","v":"9QAFAQkABQELAAUBCQAFAQsABQEJAAUBCwATAQsAEwELABMBDAARAQwAEwELAAkBAQAJAQsAEwELABMBCwATAQwAEQEVAAEBHQABAR0AAQEdAAEBDwA=","fire":[],"ports":[[66,21,8,21,43],[69,7,8,5,33],[5,14,24,20,7]],"doorInfo":[{"cells":[[21,8,21,43,0]],"branch":"","label":"前台右门 → 一楼篝火","hint":"面朝上调查。SEN ≤ 0 可直接进。其他档位每次调查积一次，累计 22 次后再按门进入。"},{"cells":[[7,8,5,33,2]],"branch":"","label":"前台左侧 → 四楼捷径","hint":"初访时前台左边是一面墙。先到四楼宽楼梯平台，从西端的门回前台，左门才会出现。","mechanism":"deskShortcut"},{"cells":[[14,24,20,7,0]],"branch":"","label":"南门 → 市街西区"}],"falls":[],"tone":[-34,-34,-34,0],"portRules":{"66/21/8":[null,"前台右门"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[431,15],[549,15],[557,15]],"9QAFAQkABQELAAUBCQAFAQsABQEJAAUBCwATAQsAEwELABMBDAAFAQEACwEMABMBCwAJAQEACQELABMBCwAEAQEABwEBAAYBCwATAQwAEQEVAAEBHQABAR0AAQEdAAEBDwA="]},"rooms":[{"key":"desk","name":"前台大厅","rects":[[0,0,30,25]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[247,249],[259,261],[339,349],[523,524],[249,339],[259,349],[343,523],[524,704]],"seams":[],"caps":[[734,704]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,261,261],[1,247,247],[2,734,704]],"arrivals":[[247,247],[261,261],[704,704]],"gates":[]},{"lines":[[259,261],[345,349],[524,525],[259,349],[345,525],[524,704]],"seams":[],"caps":[[734,704]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,261,261],[2,734,704]],"arrivals":[[261,261],[704,704]],"gates":[]}],"closedBands":{"0":1,"1":1,"31":1,"71":1,"100":1},"requires":"deskShortcut"}},
"13": {"n":"船之墓场 · 西侧","w":45,"h":40,"g":"yw8BAC0PAwArDwEALQ8BAA4PAgAfDwoAEQ8IAAgPAQABDwoAAw8BAA0PCAAVDwEAAQ8BAA0PAgAFDwIABQ8BAAIPAgACDwYAAw8BAAIPAQALDwIAAQ8IAAQPAQABDwwAAg8CAAwPAgABDwUAAw8BAAUPAgAIDwIAAw8BAA0PAQACDwQAAQ8CAAYPAgAIDwIAAQ8DAA0PAQACDwQAAQ8DAAUPAgADDwEAAQ8BAAIPAgACDwEAAQ8BAAsPAgACDwQAAQ8DAAIPAQACDwIAAg8CAAEPAgABDwIAAQ8BAAEPAQAMDwIAAg8EAAEPAwACDwIAAQ8CAAEPAQABDwMAAg8CAAEPAQABDwEADQ8BAAEPAgAKDwEAAQ8CAAEPAwABDwEAAg8CABYPAQAKDwIAAg8BAAEPAQABDwEAAQ8CAAEPAQAODwIAAg8CAAQPAgAFDwIAAQ8EAAEPAQABDwIAAQ8DAAwPAQACDwIAAQ8BAAMPAgAFDwIAAg8BAAEPAgACDwIAAg8BAA0PAQACDwMABA8DAAQPAgACDwQAAg8CAAIPAwALDwEAAg8DAAQPAwAEDwIAAQ8BAAEPAQABDwIAAQ8CAAEPAQACDwEADg8CAAYPAgAEDwIAAg8DAAEPAQABDwIAEw8CAAYPAgAEDwIAAg8EAAIPBwAODwIABg8HAAIPAQACDwMAAQ8HAA4PAgACDwIAAQ8DAAcPAwACDwEAFg8KAAgPAQABDwEAAQ8BABcPCAAIDwEAAg8CACoPAQABDwEAKw8CAAEPAQAmDwMAAQ8CACgPAQAuDwEAKw8BAAEPAQAtDwEALg8CAF8P","v":"/wD/AA0AAgECAAYBIwAMASEAAgEIAAIBIQACAQgAAgEhAAIBCAACASEAAgEIAAIBIQACAQgAAgEhAAIBCAACASEAAgEIAAIBFAACAQQAAgEFAAIBCAACARMAAgEFAAIBBQACAQgAAgETAAMBBAADAQQAAgEIAAIBEwADAQQAAwEEAAIBCAACARMAAgEGAAIBBAACAQgAAgETAAIBBgACAQQAAgEIAAcBDgACAQYABwEJAAcBDgACAQIAAgEBAAMBIwAKASQACAH/ANkA","fire":[],"ports":[[14,21,27,14,29],[11,44,26,1,44]],"doorInfo":[{"cells":[[21,27,14,29,2]],"branch":""},{"cells":[[44,25,1,44,6],[44,26,1,44,6]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[568,579],[1164,1168],[1192,1198],[568,1198],[579,1164],[1168,1213],[1192,1237]],"seams":[],"caps":[[1214,1213],[1236,1237]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1236,1237],[1,1214,1213]],"arrivals":[[1168,1168],[1236,1237]],"gates":[]}]}},
"14": {"n":"幽冥号 · 上层","w":78,"h":36,"g":"WgABDxkAAQ8YAAEPGAAEDxYABA8VAAQPFgAHDxMABw8SAAcPEwAJDxEACQ8QAAkPEgADDwMAAw8RAAMPAwADDxAAAw8DAAMPEQADDwUAAw8PAAQPBAADDw4AAw8FAAMPDwADDwMAAg8CAAIPDgADDwEAAQYBAAIPAgACDw0AAw8HAAIPDwADDwUAAQ8BAAMPDQADDwEAAQYCAAIPAQADDwwAAw8HAAMPDgACDwkAAg8NAAIPCQACDwwAAg8JAAIPDgACDwkAAg8NAAIPCQACDwwAAg8JAAIPDgAGDwEABg8NAAUPAwAFDwwABg8BAAYPDgAGDwEABg8NAAUPAwAFDwwABQ8CAAYPDgADDwEAAQ8DAAEPAQADDw0AAw8BAAEPAwABDwEAAw8MAAMPAQABDwMAAQ8BAAMPDgAFDwMABQ8NAAYPAQAGDwwABQ8DAAUPDgAFDwMABQ8NAAYPAQAGDwwABQ8DAAUPDgACDwEAAg8DAAIPAgABDw0AAw8BAAEPAwABDwEAAw8MAAIPAgABDwMAAQ8BAAMPDgACDwIAAQ8DAAEPAgACDw0AAg8CAAEPAwABDwIAAg8MAAIPAgABDwMAAQ8CAAIPDgADDwcAAw8NAAMPBwADDwwAAw8HAAMPDgAFDwMABQ8NAAUPAwAFDwwABg8BAAYPDgAFDwMABQ8NAAUPAwAFDwwABg8BAAYPDgAEDwgAAQ8NAAEPAQACDwgAAQ8MAAMPAQABDwMAAw8BAAEPDgADDwYAAQ8BAAIPDQAGDwEABg8MAAIPAgABDwMAAQ8CAAIPDgADDwUAAQ8BAAMPDQABDwEAAQ8BAAIPAQAEDwEAAQ8MAAMPBwABDwEAAQ8OAAIPAQABDwYAAQ8BAAEPDQAGDwEAAw8CAAEPDAAJDwEAAw8OAAMPCAACDw0AAg8FAAMPAQACDwwACQ8BAAMPDgADDwEAAQ8FAAMPDQABDwoAAg8MAAIPCQACDw4AAw8FAAEPAQABDwEAAQ8NAAIPAQACDwYAAg8MAAQPBQABDwEAAg8OAAIPAgABDwMAAQYCAAIPDQACDwEAAg8GAAIPDAACDwQAAQ8CAAEGAQACDw4AAg8BAAMPAgABBgIAAg8NAAIPAQACDwYAAg8MAAIPAgADDwIAAQYBAAIPDgACDwMAAQ8FAAIPDQAFDwYAAg8MAAcPBAACDw8ABA8BAAEPAQAEDw8ABA8BAAEPAQAEDw4ABg8BAAQPFAAEDxUABQ8UAAUP9gA=","v":"/wCSAAMBFwADARYAAwEXAAUBFgAEARQABQEVAAMBAgACARMAAwECAAIBEgAHARQABQEBAAEBEwAEAQIAAQESAAcBEwAJAREACQEQAAkBEgAJAREACQEQAAkBFgABARgAAwEXAAEBGgABARgAAwEWAAIBGQADARcAAwEWAAMBGAADARgAAQEXAAMBGAADARgAAQEXAAMBFQABAQIAAwECAAIBEQABAQEAAwEBAAEBEQACAQEAAwEBAAEBEwACAQEAAwEBAAIBEQACAQEAAwEBAAIBEAACAQEAAwEBAAIBEwAHARMABwESAAcBFgADARcAAwEXAAEBGQADARcAAwEXAAEBGAAIARIACAEQAAEBAQADARYABgEBAAEBFQABARQAAgEBAAMBAQACARMABQEBAAEBFgABAQQAAQEQAAcBFQAGARYAAQEDAAIBFgABARQACAERAAUBAwABARcAAQEUAAEBAQAFAREACgEQAAkBEwAFAQEAAQESAAEBAgAGARIABQEBAAEBEgACAQEABgERAAEBAgAGARAABAEBAAQBEgABAQMABQERAAEBAgAGARAAAgEDAAQBEgADAQEABQEUAAYBFQAEARcAAQEXAAEBAQABARgAAQH/AEYA","fire":[],"ports":[[13,14,28,21,27],[14,10,8,36,8],[14,36,7,10,8],[14,40,28,66,29],[14,66,28,40,28],[15,61,8,16,10]],"doorInfo":[{"cells":[[14,28,21,27,8]],"branch":""},{"cells":[[10,8,36,8,2]],"branch":""},{"cells":[[36,7,10,8,8]],"branch":""},{"cells":[[40,28,66,29,2]],"branch":""},{"cells":[[66,28,40,28,8]],"branch":""},{"cells":[[61,8,16,10,2]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[556,557],[607,609],[635,636],[738,740],[1026,1027],[1701,1702],[1858,1860],[2066,2068],[2093,2094],[2353,2354],[2405,2406],[557,635],[609,1701],[636,1026],[660,738],[740,2066],[1027,2353],[1702,1858],[1860,2094],[2068,2146],[2093,2405],[2276,2354],[2328,2406]],"seams":[],"caps":[[582,660],[634,556],[685,607],[2198,2276],[2224,2146],[2250,2328]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2198,2276],[1,634,556],[2,582,660],[3,2224,2146],[4,2250,2328],[5,685,607]],"arrivals":[[634,556],[660,660],[685,607],[2224,2146],[2276,2276],[2328,2328]],"gates":[]}]}},
"15": {"n":"幽冥号 · 下层","w":34,"h":36,"g":"JQ8BAAkPAwADDwUADA8CAAgPAgAHDwMADA8BAAkPAQAIDwMAFg8BAAkPAgAWDwEACg8BACEPAQAbDwMAHQ8BAAMPAgAcDwEAAQYDDwEAHQ8BBgEAAw8BABoPBQACDwEAGg8GAAEPAQAaDwEAAg8FABoPAgABDwIAAQ8CABoPCAAbDwEABA8BABsPAwACDwIAGw8CAAQPAgAaDwIABA8CABoPAQAFDwIAGg8BAAEPBgAaDwEAAQ8BAAIPAwAaDwIAAw8DABoPAQADDwQAGg8BAAIPAwABDwEAGg8GAAEPAQAaDwUAAg8BABoPAgACDwQAGA8BAAIPAgACDwEAGg8EAAUPAgC1Dw==","v":"/wBDAAEBIQACAQMAAQEaAAUBAgABARoABgEBAAEBGgABAQIABQEaAAIBAQACAQEAAgEaAAgBGwABAQQAAQEbAAMBAgACARsAAgEEAAIBGgACAQQAAgEaAAEBBQACARoAAQEBAAYBGgABAQEAAQECAAMBGgACAQMAAwEaAAEBAwAEARoAAQECAAMBAQABARoABgEBAAEBGgAFAQIAAQEaAAIBAgAEARgAAQECAAIBAgABARoABAG8AA==","fire":[],"ports":[[14,16,9,61,8],[139,15,30,72,5]],"doorInfo":[{"cells":[[16,9,61,8,8]],"branch":""},{"cells":[[15,30,72,5,2]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[390,392],[460,462],[733,734],[834,835],[867,868],[899,901],[356,390],[392,460],[462,734],[733,835],[834,868],[867,901],[899,1001]],"seams":[],"caps":[[322,356],[1035,1001]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,322,356],[1,1035,1001]],"arrivals":[[356,356],[1001,1001]],"gates":[]}]}},
"16": {"n":"拷问室 · 侧室","w":20,"h":20,"g":"Vg8ICAEMEw8BBgkPAQYJDwECAQgIDwEGBQAODwEGCAAEDwEGAw8BCgIIAQQJAAMPAQYDDwEGAw8MAAEGAw8BBgMPDAABBgMPAQYBAAEPDQABBgMPAQYMAAEKAggBBAMPAQIBCAEMCgABBggPAQYJAAEKAQQIDwECAQgBDAEAAQoFCAEECw8BBgEAAQYRDwEGAQABBhEPAQIBCAEEDA8=","v":"kQAFAQ8ACAEMAAkBCwAMAQgADAEFAAEBAQANAQUADAEKAAoBCgAJAQ0AAQETAAEBEwABASEA","fire":[],"ports":[[63,6,18,19,5]],"doorInfo":[{"cells":[[6,18,19,5,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[366,346]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,366,346]],"arrivals":[[346,346]],"gates":[]}]}},
"17": {"n":"月面","w":20,"h":20,"g":"ZAAUD/8AGQA=","v":"eAD/ARkB","fire":[],"ports":[[9,10,6,20,42]],"doorInfo":[{"cells":[[10,6,20,42,2]],"branch":""}],"falls":[],"inlets":[{"points":[[10,18]],"sources":[[9,20,41]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[150,151],[131,151],[150,370]],"seams":[],"caps":[[130,131]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,130,131]],"arrivals":[[370,370]],"gates":[]}]}},
"18": {"n":"破旧房屋","w":22,"h":20,"g":"TQ8BCgYIAQwODwEGBg8BBg4PAQYGDwEGDg8BBgIPAgACDwEGBg8BCgYIAQwBBgUAAQ8BBgYPAQYIDwEAAQ8BAAEPAgABBgYPAQYIDwEAAQ8CAAIPAQYGDwEGBA8FAAIPAQACDwEGBg8BBgYAAQ4BCgYIAQQGDwEGAgABDwMAAQYODwEGBQ8BAAEGDg8BBgMPAwABBg4PAQICCAEMAwABBhEPAQYDAAEGEQ8BBgMAAQYRDwEGAwABBhEPAQYDAAEGCw8=","v":"kgACARIABQERAAEBAQABAQEAAgEQAAEBAQACAQ4ABQECAAEBCgAGARAAAgEBAAMBFQABARMAAwETAAMBEwADARMAAwETAAMBEwADAQwA","fire":[],"ports":[[73,8,19,20,12]],"doorInfo":[{"cells":[[7,19,20,12,0],[8,19,20,12,0],[9,19,20,12,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[426,404]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,426,404]],"arrivals":[[404,404]],"gates":[]}]}},
"19": {"n":"地下室 · 无限食物离开后","w":37,"h":20,"g":"AQABBAIAAQIIAAEEEw8BAgQAAQQCAAECCAABBBMPAQIEAAEEAgABAggAAQQTDwECBAABBAIAAQIIAAEEEw8BAgQAAQQBDwEAAQIIAAEEEw8BAgQAAQQCAAECCAABBBMPAQIEAAEEAgABAggAAQQTDwECBAABBAIAAQIIAAEEEw8BAgQAAQQBDwEAAQIIAAEEEw8BAgQAAQQCAAECCAABBAkPAQAJDwECBAABBAIAAQIIAAEECQ8BAAkPAQIEAAEEAgABAggAAQQJDwEACQ8BAgQAAQQCABMPAQAJDwECBAABBAEPAQATDwEACQ8BAgQAAQQZAAYPAQIEAAEEGQAGDwECBQAfCHMA","v":"AgACASMAAgEjAAIBIwACASQAAQEjAAIBIwACASMAAgEkAAEBIwACARMAAQEPAAIBEwABAQ8AAgETAAEBDwACARMAAQEQAAEBEwABAQ8AGQEMABkBngA=","fire":[],"ports":[[77,3,0,7,6]],"doorInfo":[{"cells":[[2,0,6,6,0],[3,0,7,6,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[23,9]],"sources":[[81,23,8]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[521,541],[40,521],[356,541]],"seams":[],"caps":[[3,40]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3,40]],"arrivals":[[40,40],[356,356]],"gates":[]}]}},
"20": {"n":"魔女之家","w":35,"h":43,"g":"EQ8BACMPAQAhDwEAIw8BACEPAQAjDwEAIQ8BACEPAwAZDwkAGQ8CAAEPCAAZDwgAAQ8CABcPDQAXDw8AEw8RABMPBAABDwEABQ8IAA8PBwAMDwIADw8BAAEPBAAMDwEADw8HAAwPAgAPDwYADA8BABEPBQAMDwIAEw8BAB8PAQABDwMADQ8BABIPAwAeDwEAAQ8DAA0PAQAPDwIAAQ8DAB4PAQABDwwABA8BAA8PAgABDw8AEg8BAAEPDwABDwEADw8CAAYPAQAbDxMADw8TABEPEQATDw8AFQ8LAAIPAgAVDw0AFw8NABcPCwAXDwIAAQ8GABsPBwAfDwMAIQ8DAB8PAwAhDwMADQ8=","v":"4wABASEAAwEZAAkBGQACAQEACAEZAAgBAQACARcADQEXAA8BEwARARMABAEBAAEBBQAIAQ8ABwEMAAIBDwABAQEABAEMAAEBDwAHAQwAAgEPAAYBDAABAREABQEMAAIBEwABASEAAwEgAAMBHgABAQEAAwEdAAIBAQADAR4AAQEBAAwBFAACAQEADwESAAEBAQAPAREAAgEGAAEBGwATAQ8AEwERABEBEwAPARUACwECAAIBFQANARcADQEXAAsBFwACAQEABgEbAAcBHwADASEAAwEfAAMBIQADAQ0A","fire":[],"ports":[[67,20,42,148,23],[21,17,25,9,29]],"doorInfo":[{"cells":[[19,42,148,23,8],[20,42,148,23,8]],"branch":"","label":"南口 → 日记病房"},{"cells":[[17,25,9,29,8]],"branch":"","label":"内门 → 幻影所在处"}],"falls":[],"portRules":{"21/17/25":["beforeVision","魔女之家内门"]},"rooms":[{"key":"witch","name":"魔女之家 · 入口","rects":[[0,0,35,43]]}],"inlets":[{"points":[[19,41]],"sources":[[68,40,28]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1032,1034],[1454,1455],[892,1032],[1034,1454]],"seams":[],"caps":[[1490,1455]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1490,1455],[1,892,892]],"arrivals":[[892,892],[1454,1454]],"gates":[]}]}},
"21": {"n":"魔女之家","w":31,"h":35,"g":"/w94DwEKGQgBDAQPAQYPDwEGCQ8BBgQPAQYPDwEGCQ8BBgQPAQYDDwMAAg8BAAYPAQYJDwEGBA8BBgMPDAABBgUABA8BBgQPAQYCDw0AAQ8HAAIPAQYEDwEGDwABDwkAAQYEDwEGAwABDwEABQ8BAAEPDQABBgQPAQYDAAECAQAFDwEAAQQDAAEOBQ8EAAEGBA8BBgMAAQ8BAAUPAQABDwMAAQYHDwIAAQYEDwEGDgABDwECCQgBBAQPAQYNAAIPAQYODwEGDAADDwEGDg8BBgEPCwADDwEGDg8BAgMIAQwDAAEKBwgBBBIPAQIBDAEAAQoBBBsPAQYBAAEGHA8BBgEAAQYcDwEGAQABBpAP","v":"/wDZAAMBAgABARkADAEBAAUBDAANAQEABwEIAA8BAQAJAQYAAwEBAAEBBQABAQEADQEGAAUBBQAFAQYABAEGAAMBAQABAQUAAQEBAAMBCAACAQYADgERAA0BEgAMARQACwEXAAMBHQABAR4AAQEeAAEBHgABAZEA","fire":[],"ports":[[20,9,30,17,25],[70,9,26,14,17]],"doorInfo":[{"cells":[[9,30,17,25,2]],"branch":"","label":"南口 → 魔女之家入口"},{"cells":[[9,26,14,17,8]],"branch":"","storyTransfer":true,"condition":"与多萝茜的幻影告别后","label":"剧情移动 → 魔女之家的残骸"}],"falls":[],"rooms":[{"key":"vision","name":"魔女之家 · 幻影所在处","rects":[[0,0,31,35]]}],"landmarks":[[9,26,"幻影所在处"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[846,908]],"seams":[],"caps":[[815,846],[939,908]],"jumps":[],"fires":[],"sites":[[815,846]],"destinations":[[0,939,908],[1,815,846]],"arrivals":[[908,908]],"gates":[]}]}},
"22": {"n":"双子的房间","w":25,"h":25,"g":"ag8BCg0IAQwKDwEGDQ8BBgoPAQYNDwEGCg8BBg0PAQYKDwEGAQ8HAAIPAgABDwEGCg8BBgEAAg8HAAIPAQABBgoPAQYBAAIPBwACDwEAAQYKDwEGBQADDwUAAQYKDwEGAg8DAAMPAwACDwEGCg8BBgIPCQACDwEGCg8BBgIPCQACDwEGCg8BAgUIAQwBAAEKBQgBBBAPAQYBAAEGFg8BAgEIAQS5Dw==","v":"0AAHAREAAQECAAcBAgABAQwAAQECAAcBAgABAQwABQEDAAUBDgADAQMAAwEQAAkBEAAJARQAAQEYAAEB0wA=","fire":[],"ports":[[69,13,16,41,41]],"doorInfo":[{"cells":[[13,16,41,41,2]],"branch":"","label":"出口 → 三楼右端"}],"falls":[],"tone":[-34,-34,-34,0],"rooms":[{"key":"twins","name":"三楼支路 · 双子的房间","rects":[[0,0,25,25]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[413,388]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,413,388]],"arrivals":[[388,388]],"gates":[]}]}},
"23": {"n":"学院升降机","w":55,"h":100,"g":"FwABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECGAABBB0PAQIYAAEEHQ8BAhgAAQQDDwEAAg8LAAIPAgAIDwECGAABBBQACQ8BAhgAAQQHAAEPAgATDwECGQABDAEAAQoGCAEMEw8BAhkAAQQBAAECBgABBBMPAQIaAAEIBwABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEECQ8BAAkPAQIiAAEECQ8BAAkPAQIiAAEECQ8BAAkPAQIiAAEECQ8BAAkPAQIiAAEEAw8EAAEPAwABDwQAAw8BAiIAAQQCDwMAAg8HAAIPAQACDwECIgABBAEPAgACDwcAAg8FAAECIgABBAEAAg8DAAIPCQACDwECIgABBAQAAg8EAAIPAgACDwMAAQIiAAEEAQACDwQAAg8DAAIPBQABAiIAAQQDAAIPCwACDwEAAQIiAAEEAg8DAAIPBAACDwEAAg8DAAECIwAICAEMAQABCggILAABBAEAAQI0AAEEAQABAjQAAQQBAAECNQABCP8AYAA=","v":"/wDKAAEBAgALAQIAAgEiABQBIwAHAQEAAgEuAAEBNgABAf8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAWAAEBNgABATYAAQE2AAEBNQADAQEABAEuAAcBAgABASsABwECAAUBJAABAQIAAwECAAkBJgAEAQIABAECAAIBAgADASQAAQECAAQBAgADAQIABQEkAAMBAgALAQIAAQEmAAMBAgAEAQIAAQECAAMBLQABATYAAQE2AAEBNgABAf8AlwA=","fire":[],"ports":[[9,15,12,49,83],[107,33,92,24,8]],"doorInfo":[{"cells":[[15,12,49,83,0]],"branch":""},{"cells":[[33,92,24,8,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[510,527],[510,620],[4323,5038]],"seams":[],"caps":[[528,527],[675,620],[4268,4323],[5093,5038]],"jumps":[[4268,528,"lift",4323,527],[528,4268,"lift",527,4323]],"fires":[],"sites":[],"destinations":[[0,675,620],[1,5093,5038]],"arrivals":[[620,620],[5038,5038]],"gates":[]}]}},
"24": {"n":"病态的时计塔","w":25,"h":25,"g":"fw8BChMIAQwEDwEGEw8BBgQPAQYTDwEGBA8BBhMPAQYEDwEGEQ8CAAEGBA8BBg8PAgACDwEGBA8BBg0PAgAEDwEGBA8BBgsPAgAGDwEGBA8BBgEABQ8FAAgPAQYEDwEGAgADDwUAAQ8BAAMPAgACDwEGBA8BBgIPEQABBgQPAQYTAAEGBA8BBhMAAQYEDwEGBQABDwYAAg8FAAEGBA8BBgwAAQ8GAAEGBA8BBgIAAQ8BAAEPCwABDwIAAQYEDwEGBAABDw4AAQYEDwECCAgBDAEAAQoICAEEDQ8BBgEAAQYWDwEGAQABBgsP","v":"/wBPAAUBEwAFAQEAAQEDAAIBCgARAQYAEwEGABMBBgAFAQEABgECAAUBBgAMAQEABgEGAAIBAQABAQEACwEBAAIBBgAEAQEADgEPAAEBGAABARgAAQEMAA==","fire":[],"ports":[[156,12,24,31,13],[157,13,13,14,62]],"doorInfo":[{"cells":[[12,24,31,13,0]],"branch":""},{"cells":[[13,13,14,62,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[337,587]],"seams":[],"caps":[[338,337],[612,587]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,612,587],[1,338,337]],"arrivals":[[337,337],[587,587]],"gates":[]}]}},
"25": {"n":"鱼市场 · 西侧","w":30,"h":30,"g":"Ag8DABkPBAAaDwUAAQ8EAAgPCgAFDwIAAQ8EAAgPAwADDwQAAg8EAAEPBQAIDwMAAw8EAAcPBQAIDwoABw8FAAgPCAAJDwUACw8FAAcPBwAIDwgAAg8CAAQPBgAKDwUABQ8DAAIPBQAKDwYAAg8CAAMPAQABDwUACA8MAAIPAQACDwUACQ8DAAoPAgABDwEAAQ8DAAMPAQAFDwMACg8CAAEPBgABDwQAAg8EAAoPAgABDxEADQ8RAAoPAgABDxEACA8BAAEPAQACDwEAAg8OAAgPAQABDwIAAQ8BAAIPDQAJDwEAAQ8BAAIPBwABDwYACw8BAAQPDgAMDwEAAw8PAAoPAwACDwMAAw8KAAEPAgAFDwUAAQ8DAAMPFAABDwEAAg8dAAEPCAACDwEAAg8MAAEPAQACDwkAAg8BAAIPDAAEDw8AAQ8KAAQPAQAZDw==","v":"QgAEAQgACgEIAAQBCAADAQMABAEHAAUBCAADAQMABAEHAAUBCAAKAQcABQEIAAgBCQAFAQsABQEHAAcBCAAIAQgABgEKAAUBCgAFAQoABgECAAIBBQAFAQgADAEFAAUBCQADAQ0AAQEBAAMBAwABAQUAAwENAAYBAQAEAQIABAENABEBDQARAQ0AEQENAAEBAgAOAQ0AAQECAA0BDgAHAQEABgEQAA4BEAAPAQ8AAwEDAAoBAQACAQUAAQEFAAMBAwATAQUAGQEFAAgBAgABAQIADAEEAAkBAgABAQIADAEEAA8BAQAKAQQAAQEZAA==","fire":[],"ports":[[56,13,13,24,108],[86,29,26,1,18]],"doorInfo":[{"cells":[[13,13,24,108,8]],"branch":""},{"cells":[[29,23,1,18,6],[29,24,1,18,6],[29,25,1,18,6],[29,26,1,18,6],[29,27,1,18,6],[29,28,1,18,6]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[787,15]],"QgAEAQgACgEIAAQBCAADAQMABAEHAAUBCAADAQMABAEHAAUBCAAKAQcABQEIAAgBCQAFAQsABQEHAAcBCAAIAQgABgEKAAUBCgAFAQoABgECAAIBBQAFAQgADAEFAAUBCQADAQ0AAQEBAAMBAwABAQUAAwENAAYBAQAEAQIABAENABEBDQARAQ0AEQENAAEBAgAOAQ0AAQECAA0BDgAHAQEABgEQAA4BEAAPAQ8AAwEDAAoBAQACAQUAAQEFAAMBAwATAQUAGQEFAAIBAQAFAQIAAQECAAwBBAAJAQIAAQECAAwBBAAPAQEACgEEAAEBGQA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[433,435],[465,468],[678,679],[709,710],[740,748],[435,465],[468,678],[679,709],[710,740],[748,808]],"seams":[],"caps":[[403,433],[809,808]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,403,433],[1,809,808]],"arrivals":[[433,433],[808,808]],"gates":[]}]}},
"26": {"n":"叹息的海边","w":28,"h":70,"g":"FQ8HABAPAQAIDwMADA8HAAQPBQAMDwkABA8BABIPAQAFDwIAAQ8BAA0PDgAODxEADA8QAAwPCgACDwQADQ8EAAIPAwACDwIADw8NAA8PDQAPDw0ADw8PAA4PCAACDwQADg8IAAIPBAAODwwAEA8MABAPDQAPDwYAAQ8FABAPDgAODwkAAg8DAA4PCQACDwMADg8NAA8PDQAPDwwAAQ8BAA0PDwANDwoAAg8DAAwPCwACDwMADA8JAAEPBQANDwgAAQ8GAA0PEAAMDw4AAQ8BAAsPBgACDwQAAg8CAAsPCwABDwEAAg8DAAoPEgAJDwoAAQ8CAAEPBQAIDwoAAg8HAAgPEgABDwEACQ8UAAkPEwAKDxIACg8IAAMPAwACDwIACg8DAAIPAwADDwMAAg8CAAsPEQALDxEACw8RAAwPDQACDwEADA8NAAIPAQAMDwgAAg8GAAwPEAANDw8ADQ8HAAIPBAAPDw0ADw8PAA0PDwAMDwUAAg8JAA4PDAAQDwwAEQ8FAAEPBwAPDw0ADA8KAAIPBAALDwYAAQ8EAAIPAgANDw8ADQ8RAAoPDAABDwQACw8HAAIPCQAKDw4AAg8BAAsPDgACDwEACg8LAAIPBgA=","v":"LAABARcABwEVAAkBFwABAQUAAgEPAA4BDgARAQwAEAEMAAoBAgAEAQ0ABAECAAMBAgACAQ8ADQEPAA0BDwANAQ8ADwEOAAgBAgAEAQ4ACAECAAQBDgAMARAADAEQAA0BDwAGAQEABQEQAA4BDgAJAQIAAwEOAAkBAgADAQ4ADQEPAA0BDwAMAQEAAQENAA8BDQAKAQIAAwEMAAsBAgADAQwACQEBAAUBDQAIAQEABgENABABDAAOAQEAAQELAAYBAgAEAQIAAgELAAsBAQABAQIAAwEKABIBCQAKAQEAAgEBAAUBCAAKAQIABwEIABIBAQABAQkAFAEJABMBCgASAQoACAEDAAMBAgACAQoAAwECAAMBAwADAQIAAgELABEBCwARAQsAEQEMAA0BAgABAQwADQECAAEBDAAIAQIABgEMABABDQAPAQ0ABwECAAQBDwANAQ8ADwENAA8BDAAFAQIACQEOAAwBEAAMAREABQEBAAcBDwANAQwACgECAAQBCwAGAQEABAECAAIBDQAPAQ0AEQEKAAwBAQAEAQsABwECAAkBCgAOAQIAAQELAA4BAgABAQoACwECAAYB","fire":[[16,37]],"ports":[[28,6,38,22,13],[93,15,69,30,1],[113,27,66,1,20],[27,16,1,13,18]],"doorInfo":[{"cells":[[6,38,22,13,2]],"branch":""},{"cells":[[10,69,30,1,2],[11,69,30,1,2],[12,69,30,1,2],[13,69,30,1,2],[14,69,30,1,2],[15,69,30,1,2],[16,69,30,1,2],[17,69,30,1,2],[18,69,30,1,2],[19,69,30,1,2]],"branch":""},{"cells":[[27,66,1,20,6]],"branch":""},{"cells":[[16,1,13,18,8]],"branch":"","condition":"先敲门，再用万能钥匙","hint":"门锁着时，带万能钥匙到门前调查。"}],"falls":[],"senTerrain":{"0":0},"terrainVariants":{"0":[[[1251,15]],"LAABARcABwEVAAkBFwABAQUAAgEPAA4BDgARAQwAEAEMAAoBAgAEAQ0ABAECAAMBAgACAQ8ADQEPAA0BDwANAQ8ADwEOAAgBAgAEAQ4ACAECAAQBDgAMARAADAEQAA0BDwAGAQEABQEQAA4BDgAJAQIAAwEOAAkBAgADAQ4ADQEPAA0BDwAMAQEAAQENAA8BDQAKAQIAAwEMAAsBAgADAQwACQEBAAUBDQAIAQEABgENABABDAAOAQEAAQELAAYBAgAEAQIAAgELAAsBAQABAQIAAwEKABIBCQAKAQEAAgEBAAUBCAAKAQIABwEIABIBAQABAQkAFAEJABMBCgASAQoACAEDAAMBAgACAQoAAwECAAMBAwADAQIAAgELAAgBAQAIAQsAEQELABEBDAANAQIAAQEMAA0BAgABAQwACAECAAYBDAAQAQ0ADwENAAcBAgAEAQ8ADQEPAA8BDQAPAQwABQECAAkBDgAMARAADAERAAUBAQAHAQ8ADQEMAAoBAgAEAQsABgEBAAQBAgACAQ0ADwENABEBCgAMAQEABAELAAcBAgAJAQoADgECAAEBCwAOAQIAAQEKAAsBAgAGAQ=="]},"inlets":[{"points":[[16,2]],"sources":[[137,10,14]]}],"guideSites":[[19,44,"爱丽丝的回忆","26/30","由海边篝火向南。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[1017,1025],[1044,1045],[1071,1072],[1247,1251],[1835,1841],[1869,1874],[72,1024],[1017,1045],[1025,1249],[1044,1072],[1247,1919],[1841,1869]],"seams":[],"caps":[[44,72],[1052,1024],[1070,1071],[1875,1874],[1947,1919]],"jumps":[],"fires":[[1052,1024]],"sites":[[1251,1251]],"destinations":[[0,1070,1071],[1,1947,1919],[2,1875,1874],[3,44,72]],"arrivals":[[72,72],[1071,1071],[1874,1874],[1919,1919]],"gates":[1251]},{"lines":[[1017,1025],[1044,1045],[1071,1072],[1247,1251],[1835,1841],[1869,1874],[72,1024],[1017,1045],[1025,1249],[1044,1072],[1247,1919],[1841,1869]],"seams":[],"caps":[[44,72],[1052,1024],[1070,1071],[1875,1874],[1947,1919]],"jumps":[],"fires":[[1052,1024]],"sites":[[1251,1251]],"destinations":[[0,1070,1071],[1,1947,1919],[2,1875,1874],[3,44,72]],"arrivals":[[72,72],[1071,1071],[1874,1874],[1919,1919]],"gates":[]}]}},
"27": {"n":"海龟餐厅","w":26,"h":20,"g":"Ng8BChMIAQwFDwEGEw8BBgUPAQYIDwEACg8BBgUPAQYHDwEACw8BBgUPAQYKDwIABw8BBgUPAQYFAAsPAgABDwEGBQ8BBgIPAQACDw0AAQ8BBgUPAQYCDwEAAg8BAA0PAQYFDwEGEwABBgUPAQYBDwQAAg8MAAEGBQ8BBgUAAg8GAAYPAQYFDwEGAgACDw8AAQYFDwEGAgACDwEAAg8MAAEGBQ8BBgEPBAACDwgABA8BBgUPAQIJCAEMAQABCgcIAQQPDwEGAQABBhcPAQYBAAEGFw8BBgEAAQYLDw==","v":"uQAFAQsAAgEKAAEBAgANAQoAAQECAAEBFAATAQgABAECAAwBBwAFAQIABgENAAIBAgAPAQcAAgECAAEBAgAMAQgABAECAAgBFQABARkAAQEZAAEBGQABAQwA","fire":[],"ports":[[26,13,19,16,2]],"doorInfo":[{"cells":[[13,19,16,2,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"landmarks":[[12,8,"假海龟所在处"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[216,220],[268,273],[216,268],[273,481]],"seams":[],"caps":[[507,481]],"jumps":[],"fires":[],"sites":[[220,220]],"destinations":[[0,507,481]],"arrivals":[[481,481]],"gates":[220]}]}},
"28": {"n":"牡蛎的腐死海","w":31,"h":30,"g":"Pg8ICAEPEwgBDwIIBQABDwgAAQ8BAAEECw8BAgMAAQQCDwECBQABDwQAAQQODwECCg8BAgIAAQQEDwEIAg8BCAIPAQgBAAcPAQoBDA0PAwABBAQPAQICAAEIAQwBDwEIAg8FAAYPAQoBCAEAAQQJDwECAQ8BAAEIAwABDwYAAQ8BAAIPAQABBAUPAQAGDwECAQACDwECDAABBAMPCQADDwECCA8BAgQAAQQFDwcABA8BAg8PDgABDwECAQABDwUABw8HAAIPBwABAggAAg8BAAMPCgABDwUAAQIdAAEKHgABAgUAAQ8XAAEKAgABDAUAAQ8BAAEKBAgBDAEPDQABAgMABwgCAAMPAQACCAEMBgABDwMAAQoCAAEPCQACDwYAAQgBDAQAAQ8CAAEKDAABDwoAAQwDAAEKAggIAAIPBwABDwMAAQ8DAAMIBAABDwwAAQ8HAAIPAgABDyEAAQ/AAA==","v":"/wAOAAEBGwAJARcABwEUAA4BAgABAQEABQEHAAcBAgAHAQEACAECAAEBAwAKAQEABQEBAB0BAgAdAQIABAEBABcBBAAFAQEAAQEHAA0BFAAGAQEAAwEXAAQBAQACARkAAwH/ACAA","fire":[],"ports":[[26,22,13,7,38],[201,22,13,7,38],[117,0,15,48,52]],"doorInfo":[{"cells":[[22,13,7,38,6]],"branch":"海边未浸水"},{"cells":[[22,13,7,38,6]],"branch":"海边已浸水"},{"cells":[[0,13,48,52,0],[0,14,48,52,0],[0,15,48,52,0],[0,16,48,52,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"inlets":[{"points":[[22,13]],"sources":[[26,6,38],[201,6,38]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[435,457],[426,457],[435,466]],"seams":[],"caps":[[425,426],[465,466]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,425,426],[1,425,426],[2,465,466]],"arrivals":[[425,426],[435,435]],"gates":[]}]}},
"30": {"n":"屠宰场 · 冷冻室侧","w":70,"h":30,"g":"/w80DwEKBAgBBAMPFQgBDBAPAQoCCAEMEw8BBgQPAQIYDwEGEA8BBgECAQQBBhMPAQYEDwECGA8BBhAPAQYBAgEEAQYTDwEGAQADDwECAQ8BAAEPAQABDwQAAg8BAAEPAQABDwEAAw8BAAQPAQYQDwEGAQIBBAEGEw8BBgEAAw8BBgEEAQYBAhUAAQYQDwEGAQIBBAEGEw8BBgEAAw8BBgEAAQYTAAEPAQABDwEGEA8BBgECAQQBBhMPAQYEAAEGAQABBgIABQ8CAAEPCwABDwEGEA8BBgECAQQBBhMPAQYEAAEGAQABAgEPAQAFDwIAAQ8BAAEPCgABAgwIBA8BBgECAQQBBhMPAQYEAAEGAQ8BAicPAQYBAgEEAQITCAEEBAABBgkPDwARDwEGAQIBBBUPBAABDwQABQ8cAAQPAQYBAgEEFQ8EAAEPJQAEDwEGKAABCggIAQwCAAEKDAgEDwEGJwABDwEGCA8BBgIAAQYQDwECFggBDBEAAQYIDwEGAgABBicPAQIHCAEMAgABCgYIAQQIDwEGAgABBi8PAQYCAAEGDw8BBgIAAQYvDwEGAgABBg8PAQYCAAECBwgBDCcPAQYCAAEGDw8BBgIACA8BBicPAQYCAAEGDw8BBgIACA8BBicPAQYCAAEGDw8BBgoAAQYnDwEGAgABBg8PAQYKAAEGJw8BBgIAAQYPDwECCggBBCcPAQYCAAEGQg8BBgIAAQZCDwEGAgABBh8P","v":"/wA0AAYBKQAEARMAAQEEAAEBKQAEARMAAQEEAAEBKQAEARMAAgEDAAEBKQAEARMAAgEDAAEBKQAEARMAAgEDAAEBKQAEARMABgEpAAQBEwAGASkABAETAAYBKQAdAQkADwERAAMBFQAEAQEABAEFABwBBAADARUABAEBACUBBAApAQoAAgERACgBCwACAREAKQEKAAIBKAALAREAAgEwAAMBEQACATAAAwERAAIBMAADAREAAgEwAAMBEQACATAAAwERAAoBKAADAREACgEoAAMBQwADAUMAAwFDAAMBIAA=","fire":[],"ports":[[92,6,6,32,16],[95,37,29,4,1],[102,69,15,1,19],[31,53,12,7,11]],"doorInfo":[{"cells":[[5,6,32,16,8],[6,6,32,16,8]],"branch":""},{"cells":[[36,29,3,1,2],[37,29,4,1,2]],"branch":""},{"cells":[[69,14,1,19,6],[69,15,1,19,6]],"branch":""},{"cells":[[53,12,7,11,8]],"branch":"","storyTransfer":true,"condition":"在屠宰场对话选择「我带你去看雪」","label":"剧情移动 → 卡罗尔川 · 主河道"}],"falls":[],"portRules":{"31/53/12":["positive","看雪的约定"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[941,15],[1814,15]],"/wA0AAYBKQAEARMAAQEEAAEBKQAEARMAAQEEAAEBKQAEARMAAgEDAAEBKQAEARMAAgEDAAEBKQAEARMAAgEDAAEBKQAEARMABgEpAAQBEwAGASkABAETAAYBKQAbAQEAAQEJAA8BEQADARUABAEBAAQBBQAcAQQAAwEVAAQBAQAlAQQAKQEKAAIBEQAoAQsAAgERACkBCgACASgACwERAAIBMAADAREAAgEwAAMBEQACATAAAwERAAIBMAADAREAAgEwAAMBEQAKASgAAwERAAkBKQADAUMAAwFDAAMBQwADASAA"]},"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[495,496],[1086,1118],[1126,1156],[1996,1997],[496,1126],[1048,1118],[1086,1996]],"seams":[],"caps":[[426,496],[1119,1118],[2067,1997]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,426,496],[1,2067,1997],[2,1119,1118]],"arrivals":[[495,495],[1048,1048],[1996,1996]],"gates":[]},{"lines":[[495,496],[952,966],[1036,1048],[1086,1092],[1126,1156],[1996,1997],[496,1126],[952,1092],[966,1036],[1048,1118],[1086,1996]],"seams":[],"caps":[[426,496],[893,963],[1119,1118],[2067,1997]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,426,496],[1,2067,1997],[2,1119,1118],[3,893,963]],"arrivals":[[495,495],[1048,1048],[1996,1996]],"gates":[]}]}},
"31": {"n":"卡罗尔川 · 主河道","w":100,"h":70,"g":"MQ8DAGEPBABgDwMAYQ8CAGIPAwBhDwIAYQ8EAGAPAwBgDwUAXw8IADgPAQAiDwQAAQ8FADIPMQAxDy0AAQ8GADAPMAABDwIAMQ8HACMPCgAwDwYAJA8JADMPAwAlDwoAWw8DAAIPAwBcDwQAAg8BAF4PBwBdDwQAAQ8DADsPAwAeDwcAOw8CAAEPAQAeDwgACA8BADAPBQAeDwcACA8BACgPAQAKDwMACg8EAA8PBwAIDwEANQ8CAAkPAwABDwIADg8BAAEPBAAIDwIANA8DAAkPCAALDwYACA8CADQPBAAIDwkACw8HAAYPAwAzDyUAAQ8BAAcPAwAsDwIAAg8qAAUPBAAuDwMAAg8wAC4PAwABDwgACQ8IAAsPDQAuDwEAAg8JAAoPCAALDw0ALQ8MAAsPCAAMDwoAMA8KAA0PAQABDwQADg8HADEPCwANDwUAEw8CADMPCgAPDwEAFA8DADIPAwAFDwEAEQ8BABQPAwAzDwEABg8BACYPAwAyDwEALg8DADoPAQAmDwMAOQ8BAAEPAwAjDwIAJA8BABQPBgAjDwMAIQ8CABUPBgAjDwMADA8EAAIPAgAODwIAFA8DAAEPAwAjDwIACw8FAAEPBgABDwEACg8CABQPBwAhDwMACw8CAAIPBQABDwMACg8CABUPCAAgDwMACw8HAAEPAgAODwIAFA8IACAPAwAMDwgADA8GABQPBwAhDwIADA8JAAgPCQAWDwUAIA8DAA0PAQACDwQACA8MABYPAQAiDwMADQ8EAAIPAgAIDwcAAg8BABcPAQAiDwMADg8IAAYPDAAWDwEAIg8DAA4PAQABDwcAAQ8BAAYPCAAXDwEAHw8JAA4PCQAEDwIAAg8IABQPAQAdDw0ADQ8DAAEPAwAGDwUAAg8IABAPAQAcDw8ADQ8DAAEPBQADDwEAAQ8HAAEPBQAQDwEAHA8QAA0PAgABDwoAAg8LABAPAQAZDwUACg8EAAEPAQANDxAAAg8GABAPAQAYDwUADA8CAAEPAwAODxQAEg8BABgPBgAKDwcAEQ8PABQPAQAYDwIAAQ8EAAoPBgAXDwUAGA8BABkPBwAIDwUAGw8CABkPAQAbDw4AHw8CABkPAQAeDwsAHw8CABEPBQADDwEAFQ8CAAwPAwALDwYAEQ8CAA8PEgAMDwYACg8DAAoPFgACDwIADQ8bAAQPCgAHDwMACA8eAAcPBwAQDwgABA8fAAoPEwAJDwIAGA8jAAwPEwAIDwEAHg8DADoPAgACDw==","v":"MQADAWEABAFgAAMBYQACAWIAAwFhAAIBYQAEAWAAAwFgAAUBXwAIATgAAQEiAAQBAQAFATIAMQExAC0BAQAGATAAMAEBAAIBMQAHASMACgEwAAYBJAAJATMAAwElAAoBWwADAQIAAwFcAAQBAgABAV4ABwFdAAQBAQADATsAAwEeAAcBOwACAQEAAQEeAAgBOQAFAR4ABwE8AAMBCgAEAQ8ABwEIAAEBNQACAQkAAwEBAAIBDgABAQEABAEIAAIBNAADAQkACAELAAYBCAACATQABAEIAAkBCwAHAQYAAwEzACUBAQABAQcAAwEsAAIBAgAqAQUABAEuAAMBAgAwAS4AAwEBAAgBCQAIAQsADQEuAAEBAgAJAQoACAELAA0BLQAMAQsACAEMAAoBMAAKAQ0AAQEBAAQBDgAHATEACwENAAUBEwACATMACgEPAAEBFAADATIAAwEFAAEBEQABARQAAwEzAAEBBgABASYAAwFhAAMBYQADATkAAQEBAAMBIwACATkABgEjAAMBIQACARUABgEjAAMBDAAEAQIAAgEOAAIBFAADAQEAAwEjAAIBCwAFAQEABgEMAAIBFAAHASEAAwELAAIBAgAFAQEAAwEKAAIBFQAIASAAAwELAAcBAQACAQ4AAgEUAAgBIAADAQwACAEMAAYBFAAHASEAAgEMAAkBCAAJARYABQEgAAMBDQABAQIABAEIAAwBFgABASIAAwENAAQBAgACAQgABwECAAEBFwABASIAAwEOAAgBBgAMARYAAQEiAAMBDgABAQEABwEBAAEBBgAIARcAAQEfAAkBDgAJAQQAAgECAAgBFAABAR0ADQENAAMBAQADAQYABQECAAgBEAABARwADwENAAMBAQAFAQMAAQEBAAcBAQAFARAAAQEcABABDQACAQEACgECAAsBEAABARkABQEKAAQBAQABAQ0AEAECAAYBEAABARgABQEMAAIBAQADAQ4AFAESAAEBGAAGAQoABwERAA8BFAABARgAAgEBAAQBCgAGARcABQEYAAEBGQAHAQgABQEbAAIBGQABARsADgEfAAIBGQABAR4ACwEfAAIBEQAFAQMAAQEVAAIBDAADAQsABgERAAIBDwASAQwABgEKAAMBCgAWAQIAAgENABsBBAAKAQcAAwEIAB4BBwAHARAACAEEAB8BCgATAQkAAgEYACMBDAATAQgAAQEeAAMBPgA=","fire":[[87,49]],"ports":[[32,30,38,18,26],[105,7,16,19,9],[107,50,0,16,43],[146,0,67,20,19],[108,99,56,1,33],[261,87,42,3,3]],"doorInfo":[{"cells":[[30,38,18,26,8]],"branch":""},{"cells":[[6,16,19,9,2],[7,16,19,9,2],[8,16,19,9,2]],"branch":""},{"cells":[[49,0,16,43,8],[50,0,16,43,8],[51,0,16,43,8]],"branch":""},{"cells":[[0,67,20,19,4]],"branch":""},{"cells":[[99,54,1,33,6],[99,55,1,33,6],[99,56,1,33,6],[99,57,1,33,6]],"branch":""},{"cells":[[87,42,3,3,2]],"branch":""}],"falls":[],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[6794,15]],"MQADAWEABAFgAAMBYQACAWIAAwFhAAIBYQAEAWAAAwFgAAUBXwAIATgAAQEiAAQBAQAFATIAMQExAC0BAQAGATAAMAEBAAIBMQAHASMACgEwAAYBJAAJATMAAwElAAoBWwADAQIAAwFcAAQBAgABAV4ABwFdAAQBAQADATsAAwEeAAcBOwACAQEAAQEeAAgBOQAFAR4ABwE8AAMBCgAEAQ8ABwEIAAEBNQACAQkAAwEBAAIBDgABAQEABAEIAAIBNAADAQkACAELAAYBCAACATQABAEIAAkBCwAHAQYAAwEzACUBAQABAQcAAwEsAAIBAgAqAQUABAEuAAMBAgAwAS4AAwEBAAgBCQAIAQsADQEuAAEBAgAJAQoACAELAA0BLQAMAQsACAEMAAoBMAAKAQ0AAQEBAAQBDgAHATEACwENAAUBEwACATMACgEPAAEBFAADATIAAwEFAAEBEQABARQAAwEzAAEBBgABASYAAwFhAAMBYQADATkAAQEBAAMBIwACATkABgEjAAMBIQACARUABgEjAAMBDAAEAQIAAgEOAAIBFAADAQEAAwEjAAIBCwAFAQEABgEMAAIBFAAHASEAAwELAAIBAgAFAQEAAwEKAAIBFQAIASAAAwELAAcBAQACAQ4AAgEUAAgBIAADAQwACAEMAAYBFAAHASEAAgEMAAkBCAAJARYABQEgAAMBDQABAQIABAEIAAwBFgABASIAAwENAAQBAgACAQgABwECAAEBFwABASIAAwEOAAgBBgAMARYAAQEiAAMBDgABAQEABwEBAAEBBgAIARcAAQEfAAkBDgAJAQQAAgECAAgBFAABAR0ADQENAAMBAQADAQYABQECAAgBEAABARwADwENAAMBAQAFAQMAAQEBAAcBAQAFARAAAQEcABABDQACAQEACgECAAsBEAABARkABQEKAAQBAQABAQ0AEAECAAYBEAABARgABQEMAAIBAQADAQ4AFAESAAEBGAAGAQoABwERAA8BFAABARgAAgEBAAQBCgAGARcABQEYAAEBGQAHAQgABQEbAAIBGQABARsADgEfAAIBGQABAR4ACwEfAAIBEQAFAQMAAQEVAAIBDAADAQsABgERAAIBDwASAQwABgEKAAMBCgAWAQIAAgENABsBBAAKAQcAAwEIAB4BBwAHARAACAEEAB8BCgASAQoAAgEYACMBDAATAQgAAQEeAAMBPgA="],"1":[[[1154,15],[2562,15],[6046,15]],"MQADAWEABAFgAAMBYQACAWIAAwFhAAIBYQAEAWAAAwFgAAUBXwAIATgAAQEiAAQBAQAFATIAMAEyAC0BAQAGATAAMAEBAAIBMQAHASMACgEwAAYBJAAJATMAAwElAAoBWwADAQIAAwFcAAQBAgABAV4ABwFdAAQBAQADATsAAwEeAAcBOwACAQEAAQEeAAgBOQAFAR4ABwE8AAMBCgAEAQ8ABwE+AAIBCQADAQEAAgEOAAEBAQAEAQgAAQE1AAMBCQAIAQsABgEIAAIBNAAEAQgACQELAAcBBgADATMAJQEBAAEBBwADASwAAgECACoBBQAEAS4AAwECADABLgADAQEACAEJAAgBCwANAS4AAQECAAkBCgAIAQsADQEtAAwBCwAIAQwACgEwAAoBDQABAQEABAEOAAcBMQALAQ0ABQETAAIBMwAKAQ8AAQEUAAMBMgADAQUAAQERAAEBFAADATMAAQEGAAEBJgADAWEAAwFhAAMBOQABAQEAAwEjAAIBOQAGASMAAwEhAAIBFQAGASMAAwEMAAQBAgACAQ4AAgEUAAMBAQADASMAAgELAAUBAQAGAQwAAgEUAAcBIQADAQsAAgECAAUBAQADAQoAAgEVAAgBIAADAQsABwEBAAIBDgACARQACAEgAAMBDAAIAQwABgEUAAcBIQACAQwACQEIAAkBFgAFASAAAwENAAEBAgAEAQgADAEWAAEBIgADAQ0ABAECAAIBCAAHAQIAAQEXAAEBIgADAQ4ACAEGAAwBFgABASIAAwEOAAEBAQAHAQEAAQEGAAgBFwABAR8ACQEOAAkBBAACAQIACAEUAAEBHQANAQ0AAwEBAAMBBgAFAQIACAEQAAEBHAAPAQ0AAwEBAAUBAwABAQEABwEBAAUBEAABARwAEAENAAIBAQAKAQIACwEQAAEBGQAFAQoABAEBAAEBDQAQAQIABgEQAAEBGAAFAQwAAgEBAAMBDgAUARIAAQEYAAYBCgAHAREADwEUAAEBGAACAQEAAgEBAAEBCgAGARcABQEYAAEBGQAHAQgABQEbAAIBGQABARsADgEfAAIBGQABAR4ACwEfAAIBEQAFAQMAAQEVAAIBDAADAQsABgERAAIBDwASAQwABgEKAAMBCgAWAQIAAgENABsBBAAKAQcAAwEIAB4BBwAHARAACAEEAB8BCgATAQkAAgEYACMBDAATAQgAAQEeAAMBPgA="]},"inlets":[{"points":[[7,11]],"sources":[[30,53,12]]}],"guideSites":[[83,48,"小红帽","31/82","从河岸篝火出发。"],[94,67,"爱丽丝的回忆","31/83","从河岸篝火向南，调查角落的火焰。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[149,150],[648,649],[1107,1148],[1348,1349],[3030,3052],[4252,4253],[4388,4389],[4787,4791],[4883,4887],[4991,4992],[5353,5356],[5392,5395],[5456,5458],[5495,5498],[5590,5592],[6157,6158],[6254,6257],[6604,6630],[6663,6692],[6701,6704],[6735,6763],[6792,6794],[6830,6835],[149,649],[648,1348],[1107,1507],[1349,3049],[3030,3730],[3052,4252],[4253,5353],[4288,4388],[4389,4789],[4787,4887],[4791,4991],[4992,5592],[5356,5456],[5395,5495],[5458,6158],[5498,5698],[5590,6690],[6157,6257],[6254,6754],[6604,6704],[6630,6830],[6663,6763],[6692,6792],[6735,6835]],"seams":[],"caps":[[50,150],[1607,1507],[3830,3730],[4287,4288],[4987,4887],[5699,5698],[6700,6701]],"jumps":[],"fires":[[4987,4887]],"sites":[[4883,4883],[6794,6794]],"destinations":[[0,3830,3730],[1,1607,1507],[2,50,150],[3,6700,6701],[4,5699,5698],[5,4287,4288]],"arrivals":[[150,150],[1107,1107],[1507,1507],[3730,3730],[4287,4288],[5698,5698],[6701,6701]],"gates":[6794]},{"lines":[[149,150],[648,649],[1107,1148],[1348,1349],[3030,3052],[4252,4253],[4388,4389],[4787,4791],[4883,4887],[4991,4992],[5353,5356],[5392,5395],[5456,5458],[5495,5498],[5590,5592],[6157,6158],[6254,6257],[6604,6630],[6663,6692],[6701,6704],[6735,6763],[6792,6794],[6830,6835],[149,649],[648,1348],[1107,1507],[1349,3049],[3030,3730],[3052,4252],[4253,5353],[4288,4388],[4389,4789],[4787,4887],[4791,4991],[4992,5592],[5356,5456],[5395,5495],[5458,6158],[5498,5698],[5590,6690],[6157,6257],[6254,6754],[6604,6704],[6630,6830],[6663,6763],[6692,6792],[6735,6835]],"seams":[],"caps":[[50,150],[1607,1507],[3830,3730],[4287,4288],[4987,4887],[5699,5698],[6700,6701]],"jumps":[],"fires":[[4987,4887]],"sites":[[4883,4883],[6794,6794]],"destinations":[[0,3830,3730],[1,1607,1507],[2,50,150],[3,6700,6701],[4,5699,5698],[5,4287,4288]],"arrivals":[[150,150],[1107,1107],[1507,1507],[3730,3730],[4287,4288],[5698,5698],[6701,6701]],"gates":[]}]}},
"32": {"n":"老羊的店 · 河边","w":35,"h":35,"g":"Bg8BABMPBAAuDwEAFg8BABYPAQAZDwYAAw8CAAMPAgABDwQACw8aAAoPBAACDw0AAg8DAA0PAgACDw0AAg8EAAoPBQABDxQACg8ZAAkPFgABDwMAAQ8BAAYPAQACDwMAAg8KAAIPBAACDwEACw8DAAIPBAACDwQAAg8EAAIPAQABDwEABg8DAAIPBwACDwcAAg8FAAgPAgACDxAAAg8EAAgPHAAIDwEAAw8FAAEPBQABDwUAAw8CAAgPAgADDxEAAw8BAA4PDAABDwQAAw8CAAgPGgAIDxwACA8BAAIPFAACDwEACA8CAAIPFAACDwIACA8EAAQPEgAIDwEAAQ8aABUPAQAiDwEA/w8pDw==","v":"egABARkABgEDAAIBAwACAQEABAELABoBCgAEAQIADQECAAMBDQACAQIADQECAAQBCgAFAQEAFAEKABkBCQAWAQEAAwELAAMBAgAKAQIABAECAAEBCwADAQIABAECAAQBAgAEAQIAAQEIAAMBAgAHAQIABwECAAUBCAACAQIAEAECAAQBCAAcAQgAAQEDAAUBAQAFAQEABQEDAAIBCAACAQMAEQEDAAEBDgAMAQEABAEDAAIBCAAaAQgAHAEIAAEBAgAUAQIAAQEIAAIBAgAUAQIAAgEIAAQBBAASAQoAGgEVAAEBIgABAf8AKQA=","fire":[],"ports":[[31,18,27,30,37],[111,17,3,15,20]],"doorInfo":[{"cells":[[18,27,30,37,8]],"branch":""},{"cells":[[17,3,15,20,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[157,158],[193,194],[508,509],[158,193],[194,509],[508,928]],"seams":[],"caps":[[122,157],[963,928]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,963,928],[1,122,157]],"arrivals":[[157,157],[928,928]],"gates":[]}]}},
"33": {"n":"利德尔墓地","w":70,"h":100,"g":"CAABBAEAAQIKACEPCAABBAEPAQIGAAEEBg8BBgEAAQY5DwECAgABBAcPAQA6DwECAgABBAcPAQATDwEEDg8BBBcPAQICAAEEAQ8BAAIPAQACDwEAAw8BAAMPAQAlDwEAAw8BAAMPAQACDwEAAQ8BAgIAAQQHDwEANQ8BAAQPAQICAAEEBw8BADUPAQAEDwECAgABBAYAAQ8BAAEPCgAJDwIACQ8CAAsPDgABAgIAAQQNAAIPCwACDw0AAg8MAAIPCQABAgIAAQQCDxUAAg8BAAIPDQACDwIAAg8TAAECAgABBBMAAg8FAAIPDQACDwcAAg8LAAIPAQABAgIAAQQKAAIPEwABDwUAAQ8cAAECAgABBEIAAQICAAEEBA8BAAQPAQAJDwEADA8FABAPAQAMDwECAgABBAEPAQABDwIAAQ8CAAEPAgABDwEAAQ8CAAIPBAABDwEAAQ8CAAIPAQABDwgAAQ8BAAEPBAABDwQAAQ8EAAEPAQABDwMAAQ8BAAEPAQABAgIAAQRCAAECAgABBEIAAQICAAEEQgABAgIAAQQCAAUPAQAGDwEAEQ8FABsPAgABAgIAAQQCAAEPAQABDwUAAQ8CAAEPBwABDwQAAQ8NAAEPAwABDwEAAQ8BAAEPAgACDwIAAQ8BAAEPAQABDwEAAQ8EAAECAgABBEIAAQICAAEEQgABAgIAAQRCAAECAgABBAEPAQAeDwUADA8BAA8PAQABAgIAAQQFAAEPAgABDwMAAQ8CAAEPBgABDwUAAQ8KAAEPAwABDwIAAQ8HAAEPAgABDwEAAQ8DAAEPAgABAgIAAQRCAAECAgABBEIAAQICAAEEAgAFDwEACg8BAA0PBQAGDwEAFA8BAAEPAQICAAEEAgABDwIAAQ8DAAEPAgABDwEAAQ8BAAEPBAACDwMAAQ8CAAEPAQABDwkAAQ8DAAEPAgABDwQAAQ8CAAEPAgABDwUAAQ8BAgIAAQRCAAECAgABBEIAAQICAAEECQACDyQAAg8LAAIPBAABAgIAAQQSAAIPCAACDwsAAg8JAAIPDAABAgMAIAgBDAMAAQodCCQAAQQDAAECHwAjDwMAQw8DAEMPAwA0DwEAAg8CAAIPBAACDwYAAg8EAAIPAwACDwkAHg8HAAIPIgAaDwQAAg8PAAIPCgAmDwwAAg8PAAIPAgAkDwIAAg8DAAIPCAACDwYAAg8GACYPCQACDwkAAg8JABIPBQARDwIAAg8WAAIPAQATDwYAFQ8QAAIPBQAUDwYAFA8NAAIPBgAXDwYAFw8DAAIPCgAaDwkAFw8LABsPCwAWDwUAAg8CABwPDAAWDwcAHQ8OABUPAwAgDw4AFA8FAB8PDgAVDwMAGw8TABYPAwAQDx0AFw8BABAPHQAXDwMADw8bABgPAwAQDxUAHQ8DABEPFQAeDwMAEA8VAB0PAwARDxUAHg8DAA8PFQAeDwUADg8UACAPAwAPDxEAIg8FAA4PEQAjDwMADg8SACIPBQANDxIAFA8NAAEEBAAODxIAEg8CAAIPCQACDwEEBQANDxIAEw8OAAEEBAAODxIAEg8PAAEEBQANDxIACw8DAAEPDgACDwIAAQQDAAIPAQAMDxIACg8XAAEEBQAODxEACw8MAAsPBgANDxEADg8GABAPAwAPDxAADw8IAA4PAQASDw4ADg8BAAIPBQAODwMAFg8JAA8PCAAODwEAGA8IABIPBAAODwMAGA8HABMPBAAMDwUAFw8HABQPAgAODwMANA8CAAwPBQAyDwIACg8HADIPAgAKDwMAAg8EADAPBAAKDwcAMg8EAAkPCAAwDwQACg8NACgPCAAEDwEABg8KACgPAQACDwUACw8BAAIPBQADDwEAGQ8XAAkPDAAqDwIABA8DAAMPEQAqDwIAAg8bACYPAgAGDwYAAQ8nAA8PBAAEDwIAAQ8EAAMPJQAODwEAAQ8LAAcPBwACDxsADw8PAAQPDQAEDwYAAg8LABIPAQACDwEACA8BAAIPBQAzDwIACg8CALEP","v":"CQABAUUAAQFFAAEBRQABAUUAAQE1AAEBDwABATUAAQEPAAEBNQABAQgABgEBAAEBAQAKAQkAAgEJAAIBCwAOAQQADQECAAsBAgANAQIADAECAAkBBgAVAQIAAQECAA0BAgACAQIAEwEEABMBAgAFAQIADQECAAcBAgALAQIAAQEEAAoBAgATAQEABQEBABwBBABCAQgAAQEEAAEBCQABAQwABQEQAAEBEQABAQEAAgEBAAIBAQACAQEAAQEBAAIBAgAEAQEAAQEBAAIBAgABAQEACAEBAAEBAQAEAQEABAEBAAQBAQABAQEAAwEBAAEBAQABAQQAQgEEAEIBBABCAQQAAgEFAAEBBgABAREABQEbAAIBBAACAQEAAQEBAAUBAQACAQEABwEBAAQBAQANAQEAAwEBAAEBAQABAQEAAgECAAIBAQABAQEAAQEBAAEBAQAEAQQAQgEEAEIBBABCAQUAAQEeAAUBDAABAQ8AAQEEAAUBAQACAQEAAwEBAAIBAQAGAQEABQEBAAoBAQADAQEAAgEBAAcBAQACAQEAAQEBAAMBAQACAQQAQgEEAEIBBAACAQUAAQEKAAEBDQAFAQYAAQEUAAEBBQACAQEAAgEBAAMBAQACAQEAAQEBAAEBAQAEAQIAAwEBAAIBAQABAQEACQEBAAMBAQACAQEABAEBAAIBAQACAQEABQEFAEIBBABCAQQACQECACQBAgALAQIABAEEABIBAgAIAQIACwECAAkBAgAMASUAAwFDAAMBQwADAUMAAwFDAAMBNwACAQIABAECAAYBAgAEAQIAAwECAAkBHgAHAQIAIgEaAAQBAgAPAQIACgEmAAwBAgAPAQIAAgEkAAIBAgADAQIACAECAAYBAgAGASYACQECAAkBAgAJASgAAgECABYBAgABAS4AEAECAAUBLgANAQIABgE0AAMBAgAKAToACwE8AAUBAgACAT4ABwFAAAMBQgAFAUIAAwFEAAMBRAABAUQAAwFCAAMBQgADAUQAAwFCAAMBRAADAUIABQFCAAMBQgAFAUIAAwFCAAUBMwASATIAAgECAAkBAgAGATIAEwEyABUBKgADAQEADgECAAYBKwAdASoADAELAAYBLAAGARAAAwEuAAgBDgABATEABQEOAAMBLgAIAQ4AAQEyAAQBDgADATIABAEMAAUBMgACAQ4AAwE0AAIBDAAFATIAAgEKAAcBMgACAQoAAwECAAQBMAAEAQoABwEyAAQBCQAIATAABAEKAA0BKAAIAQsACgEoAAEBAgAFAQsAAQECAAUBHQAXAQkADAEqAAIBBAADAQMAEQEqAAIBAgAbASYAAgEGAAYBAQAnAQ8ABAEEAAIBAQAEAQMAJQEQAAsBBwAHAQIAGwEPAA8BBAANAQQABgECAAsBEgABAQIAAQELAAUB8gA=","fire":[[33,91]],"ports":[[184,35,94,12,7],[58,69,94,1,28],[37,0,89,63,56],[34,36,8,27,68],[35,9,0,11,68]],"doorInfo":[{"cells":[[35,94,12,7,8]],"branch":""},{"cells":[[69,92,1,28,0],[69,93,1,28,0],[69,94,1,28,0],[69,95,1,28,0]],"branch":""},{"cells":[[0,89,63,56,0]],"branch":""},{"cells":[[36,8,27,68,8]],"branch":""},{"cells":[[9,0,11,68,0]],"branch":""}],"falls":[],"tone":[-68,-68,-68,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[2793,15],[4982,15]],"CQABAUUAAQFFAAEBRQABAUUAAQE1AAEBDwABATUAAQEPAAEBNQABAQgABgEBAAEBAQAKAQkAAgEJAAIBCwAOAQQADQECAAsBAgANAQIADAECAAkBBgAVAQIAAQECAA0BAgACAQIAEwEEABMBAgAFAQIADQECAAcBAgALAQIAAQEEAAoBAgATAQEABQEBABwBBABCAQgAAQEEAAEBCQABAQwABQEQAAEBEQABAQEAAgEBAAIBAQACAQEAAQEBAAIBAgAEAQEAAQEBAAIBAgABAQEACAEBAAEBAQAEAQEABAEBAAQBAQABAQEAAwEBAAEBAQABAQQAQgEEAEIBBABCAQQAAgEFAAEBBgABAREABQEbAAIBBAACAQEAAQEBAAUBAQACAQEABwEBAAQBAQANAQEAAwEBAAEBAQABAQEAAgECAAIBAQABAQEAAQEBAAEBAQAEAQQAQgEEAEIBBABCAQUAAQEeAAUBDAABAQ8AAQEEAAUBAQACAQEAAwEBAAIBAQAGAQEABQEBAAoBAQADAQEAAgEBAAcBAQACAQEAAQEBAAMBAQACAQQAQgEEAEIBBAACAQUAAQEKAAEBDQAFAQYAAQEUAAEBBQACAQEAAgEBAAMBAQACAQEAAQEBAAEBAQAEAQIAAwEBAAIBAQABAQEACQEBAAMBAQACAQEABAEBAAIBAQACAQEABQEFAEIBBABCAQQACQECACQBAgALAQIABAEEABIBAgAIAQIACwECAAkBAgAMASUAAwFDAAMBQwADAUMAAwFDAAMBNwACAQIABAECAAYBAgAEAQIAAwECAAkBHgAHAQIAIQEbAAQBAgAPAQIACgEmAAwBAgAPAQIAAgEkAAIBAgADAQIACAECAAYBAgAGASYACQECAAkBAgAJASgAAgECABYBAgABAS4AEAECAAUBLgANAQIABgE0AAMBAgAKAToACwE8AAUBAgACAT4ABwFAAAMBQgAFAUIAAwFEAAMBRAABAUQAAwFCAAMBQgADAUQAAwFCAAMBRAADAUIABQFCAAMBQgAFAUIAAwFCAAUBMwASATIAAgECAAkBAgAGATIAEwEyABUBKgABAQEAAQEBAA4BAgAGASsAHQEqAAwBCwAGASwABgEQAAMBLgAIAQ4AAQExAAUBDgADAS4ACAEOAAEBMgAEAQ4AAwEyAAQBDAAFATIAAgEOAAMBNAACAQwABQEyAAIBCgAHATIAAgEKAAMBAgAEATAABAEKAAcBMgAEAQkACAEwAAQBCgANASgACAELAAoBKAABAQIABQELAAEBAgAFAR0AFwEJAAwBKgACAQQAAwEDABEBKgACAQIAGwEmAAIBBgAGAQEAJwEPAAQBBAACAQEABAEDACUBEAALAQcABwECABsBDwAPAQQADQEEAAYBAgALARIAAQECAAEBCwAFAfIA"]},"inlets":[{"points":[[9,1]],"sources":[[35,12,63]]}],"guideSites":[[31,92,"小红帽","33/23","传送到墓地篝火，找她说完本地对话。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[569,574],[644,654],[724,727],[730,736],[797,800],[3046,3047],[3956,3957],[5076,5077],[5496,5497],[6231,6252],[6265,6266],[6322,6324],[6331,6335],[6394,6401],[6545,6578],[79,569],[574,644],[596,3046],[654,724],[727,797],[730,800],[3047,3957],[3956,5076],[5077,5497],[5496,6266],[6252,6322],[6265,6545],[6324,6394],[6331,6471],[6578,6648]],"seams":[],"caps":[[9,79],[6230,6231],[6403,6333],[6615,6545],[6649,6648]],"jumps":[],"fires":[[6403,6333]],"sites":[[6471,6471]],"destinations":[[0,6615,6545],[1,6649,6648],[2,6230,6231],[3,596,596],[4,9,79]],"arrivals":[[79,79],[149,149],[596,596],[6231,6231],[6545,6545],[6578,6578]],"gates":[79,2626]}]},"gateNotes":[[9,1,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"34": {"n":"里彭大圣堂","w":60,"h":70,"g":"pAABBAcPAQIzAAEEBw8BAjMAAQQHDwECMwABBAcAAQIzAAEEBwABAgwAAQQGDwECHwABBAIAAw8CAAECDAABBAYAAQIfAAEEAgADDwIAAQINAAEMAQABCgEMAgABAh8AAQQHAAECDQABBAEAAQIBBAIAAQIfAAEEBwABAg4AAQgBAAEEAgABAh8AAQQHAAECEAABBAIAAQIgAAIIAQwBAAEKAggRAAEEAgABAiIAAQQBAAECEwABBAIAAQIEAAEEEw8BAgIAAQQDDwECAgABBAEAAQITAAEEAgABAgQAAQQTDwECAgABBAMPAQICAAEEAQABAhMAAQQCACQPAQADDwECEAABBAIABg8TAAsPAQADDwECEAABBAUAAQ8XAAEPCwABDwECEAABBCkAAQ8BAhAAAQQDDwEKAwgBDBMPAQ4CAAEKBggBDAIAAQoBCBEAAQQDDwECAwABBBMPAQYCAAECBgABBAIAAQISAAEEAw8BAgMAAQQTDwEGAg8BAgYAAQQCAAECEAABBAcPAQIBAAEEEw8BBgIPAQIGAAEEAgABAhAAAQQHDwECAQABBBMPAQYCDwECBgABBAIAAQIQAAEEBw8BAgEAAQQWDwECBgABBAIAAQIQAAEEBw8BAgEAAQQTDwEOAgABAgYAAQQCAAECEAABBAcPAQIBAAEEEw8BBgIPAQIGAAEEAgABAhAAAQQBAAEPAwACDwECAQABBBMAAQYCDwECBgABBAIAAQIQAAEEBwABAgEAAQQTAAEGAgABAgYAAQQCAAECAwABBAIPAQIJAAEEBwABAgEAAQQTAAEGAgABAgYAAQQCAAECAwABBAIPAQIJAAEEBwABAgEAAQQTAAEGAgABAgUAAQQBDwIABw8BAgoABwgCAAEEEwABBgIAAQIFAAEEAQ8CAAcPAQITAAEECA8DAAgPAQYCAAECBQABBAEPAgAHDwECEwABBBAAAw8BBgIAAQIFAAEECQABDwECEwABBBMAAQ8CAAECBQABBAoAAQITAAEEEwABDwIAAQIFAAEECgABAhMAAQQBAAMPAQADDwMAAw8BAAMPAQABDwIAAQIFAAEEBgABDwMAAQITAAEEEwABDwIAAQIFAAEEBgABDwMAAQITAAEEFgABAgUAAQQKAAECEwABBBMAAQoCCAYAAQQKAAECCwABBAEPAQIFAAEEAQADDwEAAw8DAAMPAQADDwEAAQIJAAUIAQwBAAEKAggMAAEEAQABAgUAAQQTAAECDQABBAEPAQABAg4AAQQBAAECBQABBBMAAQINAAEEAQ8BAAECDQABBAEPAQABAgUAAQQTAAECDQABBAEPAQABAg0AAQQCAAEPAQIEAAEEAQADDwEAAw8DAAMPAQADDwEAAQINAAEEAQ8BAAECDAABBAEPAwABAgQAAQQTAAECBQABBAkPAQABAgcAAQQFDwIAAQoBCAUAAQQTAAECBQABBAkPAQABAgcAAQQFDwEAAQoIAAcIAQwDAAEKBwgGAAEECA8CAAECBwABBAYAAw8BAg0AAQwBAAEKDgABBAoAAQIHAAEECQABAg0AAQQBAAECDgABBAEAAQoICAgAAQQEAAEKAggBDAEAAQINAAEEAQABAg4AAQQBAAECEQAECAMAAQQBAAECDQABBAEAAQIOAAEEAQABAhgAAQQBAAECDAABBAEPAQABDwECDQABBAEAAQIYAAEEAQABAgwAAQQBDwEAAQ8BAg0AAQQBAAECFgABBAIPAQAODwMADw8BAAIPAQIUAAEEAg8BAA4PAwAPDwEAAg8BAhQAAQQCDwEADg8DAA8PAQACDwECFAABBCYAAQIUAAEEJgABAhQAAQQRAAMPEgABAhUACAgBDAgAAw8JAAEKCAgeAAEEBwABDwMAAQ8IAAECJwADCAEMCwABCgQIKwABBAsAAQIvAAEECwABAjAAAwgBDAMAAQoDCDQAAQQDAAECNwABBAMAAQI3AAEEAwABAh4A","v":"/wBaAAcBNQAHATUAAgEDAAIBDgAGASEAAgEDAAIBDwABAQIAAgEhAAcBDwABAQIAAgEhAAcBEgACASEABwESAAIBJAABARUAAgEkAAEBFQACASQAAQEVAAIBJAABARUAAgEkAAEBFQACAQYAEwELAAEBFQAFAQEAFwEBAAsBEwApAS8AAgEIAAIBMAACAQgAAgE6AAIBOgACAToAAgE6AAIBMAACAQgAAgE6AAIBEgABAQEAAwEFABMBCwACARIABwEDABMBAQACAQgAAgESAAcBAwATAQEAAgEIAAIBEgAHAQMAEwEBAAIBCAACARwAEwEBAAIBCAACASQAAwEJAAIBCAACARwAEAEEAAIBBwAJARYAEwEBAAIBBwAKARUAEwEBAAIBBwAKARUAAQEDAAEBAwADAQMAAQEDAAEBAQACAQcABgEBAAMBFQATAQEAAgEHAAYBAQADARUAFgEHAAoBFQATAQoACgEVAAEBAwABAQMAAwEDAAEBAwABARAAAQEQAAEBBwATARAAAQEQAAEBBwATARAAAQEQAAEBBwATARAAAQEPAAIBBwABAQMAAQEDAAMBAwABAQMAAQEQAAEBDwADAQYAEwEQAAEBDgACAQgAEwEQAAEBDgABAREAAwEXAAIBCQAGARIAAQEQAAoBCQAJAQ8AAQEQAAEBEgAEAQQAAQEPAAEBEAABARoAAQEPAAEBEAABARoAAQEPAAEBEAABARoAAQEPAAEBEAABARoAAQEOAAMBDwABARoAAQEOAAMBDwABARoAAQEOAAMBDwABARgAJgEWACYBFgARAQMAEgEfAAgBAwAJASgABwEBAAMBAQAIASwACwExAAsBMQALATUAAwE5AAMBOQADATkAAwEfAA==","fire":[[48,9]],"ports":[[34,8,28,27,17],[62,27,27,24,30],[33,27,69,36,8],[61,7,10,6,44]],"doorInfo":[{"cells":[[8,28,27,17,2]],"branch":""},{"cells":[[25,27,24,30,8],[26,27,24,30,8],[27,27,24,30,8],[28,27,24,30,8],[29,27,24,30,8]],"branch":"","condition":"拉下圣堂地下室的拉杆","mechanism":"chapelLever"},{"cells":[[26,69,36,8,2],[27,69,36,8,2],[28,69,36,8,2]],"branch":""},{"cells":[[7,10,6,44,2]],"branch":""}],"falls":[{"k":"ring","p":[[10,19],[11,19],[12,19]],"t":[0,0,9]},{"k":"ring","p":[[18,19],[19,19],[20,19],[21,19],[22,19],[23,19],[24,19],[25,19],[26,19],[27,19],[28,19],[29,19],[30,19],[31,19],[32,19],[33,19],[34,19],[35,19],[36,19]],"t":[0,0,9]},{"k":"safe","p":[[38,21],[39,21]],"t":[0,0,5],"push":true},{"k":"safe","p":[[38,26],[39,26]],"t":[0,0,3],"push":true}],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[2530,15]],"/wBaAAcBNQAHATUAAgEDAAIBDgAGASEAAgEDAAIBDwABAQIAAgEhAAcBDwABAQIAAgEhAAcBEgACASEABwESAAIBJAABARUAAgEkAAEBFQACASQAAQEVAAIBJAABARUAAgEkAAEBFQACAQYAEwELAAEBFQAFAQEAFwEBAAsBEwApAS8AAgEIAAIBMAACAQgAAgE6AAIBOgACAToAAgE6AAIBMAACAQgAAgE6AAIBEgABAQEAAwEFABMBCwACARIABwEDABMBAQACAQgAAgESAAcBAwATAQEAAgEIAAIBEgAHAQMAEwEBAAIBCAACARwAEwEBAAIBCAACASQAAwEJAAIBCAACARwAEAEEAAIBBwAJARYAEwEBAAIBBwAKARUAEwEBAAIBBwAKARUAAQEDAAEBAwADAQMAAQEDAAEBAQACAQcABgEBAAMBFQATAQEAAgEHAAYBAQADARUAFgEHAAoBFQATAQoACgEVAAEBAwABAQMAAwEDAAEBAwABARAAAQEYABMBEAABARAAAQEHABMBEAABARAAAQEHABMBEAABAQ8AAgEHAAEBAwABAQMAAwEDAAEBAwABARAAAQEPAAMBBgATARAAAQEOAAIBCAATARAAAQEOAAEBEQADARcAAgEJAAYBEgABARAACgEJAAkBDwABARAAAQESAAQBBAABAQ8AAQEQAAEBGgABAQ8AAQEQAAEBGgABAQ8AAQEQAAEBGgABAQ8AAQEQAAEBGgABAQ4AAwEPAAEBGgABAQ4AAwEPAAEBGgABAQ4AAwEPAAEBGAAmARYAJgEWABEBAwASAR8ACAEDAAkBKAAHAQEAAwEBAAgBLAALATEACwExAAsBNQADATkAAwE5AAMBOQADAR8A"]},"inlets":[{"points":[[27,17]],"sources":[[34,8,28]]}],"guideSites":[[51,5,"小红帽","34/74","到大圣堂的篝火区。"],[51,10,"布莱克维尔的信件","34/190","先在解闷之兽战前和市街医师交谈，再于进行度 10 前在圣堂找她。进行度达到 10 后回此处拾信。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[487,491],[589,591],[648,649],[1091,1094],[1096,1118],[1120,1129],[1154,1156],[1178,1180],[1690,1691],[1748,1750],[1778,1779],[2089,2092],[2367,2378],[2392,2393],[2932,2933],[2984,2992],[3327,3328],[3508,3524],[3807,3810],[351,651],[487,547],[491,1091],[589,649],[648,1128],[1047,1107],[1094,1154],[1096,1156],[1118,1178],[1120,1180],[1129,2089],[1179,1299],[1690,1750],[1707,3327],[1778,2378],[2092,2392],[2393,2933],[2932,2992],[2984,3524],[3328,3508],[3510,3810],[3807,4107]],"seams":[],"caps":[[588,589],[607,547],[1151,1091],[1167,1107],[1647,1707],[1688,1748],[4167,4107]],"jumps":[[1151,1691,"ring",1091,1691],[1167,1707,"ring",1107,1707],[1299,1599,"safe",1299,1599],[1599,1779,"safe",1599,1779]],"fires":[[588,589]],"sites":[[351,351],[651,651]],"destinations":[[0,1688,1748],[1,1647,1707],[2,4167,4107],[3,607,547]],"arrivals":[[547,547],[1047,1047],[1707,1707],[4107,4107]],"gates":[]},{"lines":[[487,491],[589,591],[648,649],[1091,1094],[1096,1118],[1120,1129],[1154,1156],[1178,1180],[1690,1691],[1748,1750],[1778,1779],[2089,2092],[2367,2378],[2392,2393],[2932,2933],[2984,2992],[3327,3328],[3508,3524],[3807,3810],[351,651],[487,547],[491,1091],[589,649],[648,1128],[1047,1107],[1094,1154],[1096,1156],[1118,1178],[1120,1180],[1129,2089],[1179,1299],[1690,1750],[1707,3327],[1778,2378],[2092,2392],[2393,2933],[2932,2992],[2984,3524],[3328,3508],[3510,3810],[3807,4107]],"seams":[],"caps":[[588,589],[607,547],[1151,1091],[1167,1107],[1688,1748],[4167,4107]],"jumps":[[1151,1691,"ring",1091,1691],[1167,1707,"ring",1107,1707],[1299,1599,"safe",1299,1599],[1599,1779,"safe",1599,1779]],"fires":[[588,589]],"sites":[[351,351],[651,651]],"destinations":[[0,1688,1748],[2,4167,4107],[3,607,547]],"arrivals":[[547,547],[1047,1047],[4107,4107]],"gates":[]}],"closedBands":{"0":1,"1":1,"31":1,"71":1,"100":1},"requires":"chapelLever"}},
"35": {"n":"心脏的庭园","w":60,"h":70,"g":"AgABBAEAAQICAAUPBgAFDw0ABA8KAAEPBQABBAIAAQICAAEEAQABAgIABQ8GAAUPAgABBAMPAQYCDwIAAg8BAAkPAgAFDwEAAw8CAAECAQACDwEAAQIUAAEEAw8BBhsPAgABAgEAAg8BAAgPAQYNDwEAAQ8BAAEGHQABAgIAAQQBAAgPAQYNDwMAAQYOAAEPCwgBDAIAAQICAAEECQABBhAAAQYOAAwPAQYCAAECAg8BAAIIAg8BDAQAAQYCAAEKAggDDwIAAQoBCAEMAwABBgMAAQ8KCAEECw8BBgIAAQICDwMAAg8BBAQAAQYCAAECAgADDwIAAw8DAAEPAwALDwEGCwABDwIAAQ8FAAEPAQABBAEPAgABDwEGAgABAgIPAgABBAIAAw8DAAEPAwAMDwQAAQoBCAEMBAABDwIAAQ8CAAUPAQQEAAEGAgABAgIPAgABBAIAAQIBAAEEBwABDwoAAQ8EAAMPBAABDwIAAQICAAUPAQQEAAEPAgABAgIAAg8BBAIAAQICAAcIAQQKAAEGBAADDwQAAQ8CAAECAQQHDwQAAQ8CAAECAgACDwEEAgABAgEPAwADDwIAAQQKAAEGBAABBgkAAQIBBAgPAgABDwEGAgABAgMAAQ8BBAIAAQIBDwEAAg8BAAEPAQABDwEAAQQFAAEKAQgBDAIAAQIECAEAAwgBDAIAAQ4CAAECAQQDDwIAAQ8FAAEGAgABAgEPAgABDwEEAgABAgIAAg8DAAEPAQABBAUAAw8CAAoPAgABDwIAAQIBBAMPCAABDwIAAg8DAAEEAgABAgoAAQgCDwIAAw8CAAkPAQYCAAECAggBAAEECwABBgIAAQICAAMPAgABAgEAAw8BBAQPAQIBAAIPAgABBgEAAQ8CAAEPCAABDwIABA8BBAsAAQ8CAAIPAQADDwIAAQIBAAMPAQQEDwECAg8BBAIAAQYGAAEKAggBDAMAAQ8CAAQPAQQFAAEKBQgBDwIAAg8EAAIIBQABBAIAAQ8BAAECAg8BBAIAAQYGAAEGAw8DAAEGBQABAgEEBAAHDwEGAgANDwEGBAABAgIAAQQCAAEGBgABBgMPAwABBgUAAQIBDwUABg8BBgIADQ8BBgQAAQIDDwIAAQ8CAAEKAwgBBAYAAQ8FAAECAQ8HAAQPAQYNAAEPAQABBgQAAQICDwEEAgABBgIAAQYDDwEGBgABDwUAAQIBBAEPBgAEDwEGDwABBgQAAQICAAEEAgABDwIAAQYDDwECBggBBAUAAQIBBAsAAQYDAAEKBwgBDAMAAQYEAAQPAgABDwIAAQYBAAEPAQACDwEGBQ8FAAECAQQFAAEOBQABBgMAAw8BAAEEAg8BAAEGAwABBgQABA8CAAEGAgABDwMAAg8BBgUPBQABDwEEBQABBgUAAQYDAAMPAQABBAMPAQYDAAEGCgABBgIAAQ8FAAEGCgABDwEEBAABDwEGBQABDwMAAQIDAAEEAgABDwEGAwABAgYIAQwCAAEKAQQIAAEGAwABCgMIAQwCAAECAQQFAAEGBQABDwMAAQIDAAEEAwABBgMACA8CAAEPAQYIAAEPAwACDwEGAg8CAAECAQQFAAEGBQABBgMAAQIBAAIPAQQDAAEGAwAIDwIAAQ8BBggAAQ8DAAIPAQYCDwIAAQ8BBAMAAQ8BAAEGBQABBgMAAQIBAAIPAQQDAAEGCAABDwEAAQ8CAAEPAQIECAEMAwABBgQAAQ8BBgQAAQ8BBAUAAQ8FAAEGAwABAgMAAQQDAAEGDgAGDwMAAQYFAAEGBAABAgEEBQABDwIAAw8BBgMABQ8DAAEGAgABDgIAAQ4CAAEOBQAGDwMAAQIFCAEAAQgBDAIAAQICDwQAAQYDAAEPAQABBgMABQ8DAAEGAgABBgIAAQYCAAEGBQABBggABA8BBgQPAgABAgEPBQABBgIAAw8BBgsAAQYCAAEGAgABBgIAAQYFAAEGCAAEDwEGBA8CAAEPAQQFAAEGAgADDwEGCwABDwIAAQ8CAAEPAgABDwUIAQQMAAEGAQABDwQAAQ8BBAUAAQIFCAEACwgBDwIAAQ8CAAEGAgAGDwEGDAABDwYAAQIBBAUAEw8CAAEPAgABBgIAAQYGDwwAAQ8GAAECAQQFABMPAgABBgIAAQYCAAEGBQABDwQAAQoECAEMAgABBgMAAQ4CAAECAQQaAAEGAgABBgIAAQYCAAMPBQABBgQPAQYCAAEGAwABBgIAAQIBDwMAAQoNCAEMBg8CAAEGAgABDwIAAQ8DAAEPBgABBgUPAgABDwMIAQQCAAECAQ8DAAIPAQABDwEAAQQJDwEAAQ8CAAEPAwABBgIAAQYCAAEGCgABDwQAAQYCAAUPAgABAgEEAwACDwEAAQ8BAAEECQ8IAAEGAgABBgIAAQYKAAEPBAABBgIABQ8CAAECAQQDAAECBAABBBEAAQYCAAEPAgABBgoAAQYEAAEGCQABAgEEAwABAgMPAQABBBEAAQYCAAEPAgABBgMAAQoGCAEEBAABAgMIAQwFAAECAQQDAAECAw8BAAEEAQABCgQIAg8CCAEMAgABDgMAAQYCAAEGAgABBgMAAQYHDwQABQ8FAAECAQQDAAUPAQYBAAMPAgACDwIAAQQCAAEPAwABBgIAAQYCAAEGAwAIDwQABQ8FAAECAQQDAAUPAQYBAAMPBgABBAIAAQ8DAAEGAgABBgIAAQYDAAEPFQABAgEECAABBgEPAQIGAAIPAQQCAAECAwgBAAIIAQACCAEEAwABAhUIAQABDwgIAQQBDwECBgACDwEEAgABAgEPAQABDwMAAg8BBAEPAwAWDwECAQ8BAAEPAQAEDwEAAQQBAAECAw8CAAIPAQABBAIAAQIBDwEAAQ8DAAIPAQQBDwMAFg8BAgIAAQ8BAAQPAQABBAEAAQIBAAEPAwACDwEAAQQCAAECAQABDwYAAQQBDxkAAQIBAAEPBwABBAEAAQIIAAEEAgABAgEAAQ8GAAEEGgABAgEAAQ8HAAEEAQABAgkAAggKAAQIAQwDAAEKDggBDwIAAQICAAEEBw8BAAkPAQIBAAEPAwAFDwIAAg8CAAEEAwABBg8PAgABAgIAAQQHDwEACQ8BAgEAAQ8DAAUPAgACDwIAAQQDAAEGDg8BBgIAAQICAAEEEQABAhAAAQQDAAEGDAABDwEAAQYCAAECAQACDwIAAw8FAAMPBAASDwMAAQYOAAEGAgABAgEAAg8DAAEPBwABDwUAEg8DAAEGAgABCgIPBQgBDAMAAQYCAAECAQABDwEEJgABDwIAAQICDwEAAQQDDwEGAwABBgIAAQICAAEEDgABCgEIAg8ECAEMAQABCgkIAQwDAAEPAgABAgMPAQQDDwEGAwABDwIAAQ8CAAEEDgABAgMPAgABBAIPAQABAgMAAQQCDwEGAg8BBgMAAQYCAAECAw8BBAMAAQYDAAEGAgABAgIPAQQBAAMPCgABAgEPAgACDwEEAg8BAAECAw8BBAIPAQYCDwEGAwABBgIAAQICAAEPAQQDAAEGAwABBgIAAw8BBAEAAw8DAAEPAgABDwMAAQIDAAIPAQQDAAECAw8BBAIAAQYCAAEGAwABBgIAAQICAAEPAQQDAAEGAwABBgIAAQ8DAAcIAQwCAAEKAwgGAAEEAwABAgMAAQQCAAEGAgABBgMAAQYCAAUPAwABBgMAAQYCAAECBQACDwMAAQQCAAMPAgABBAUPAwAFDwIAAQYCAAEGAwABBgIABQ8DAAEGAwABBgIAAQIFAAIPAgABDwEEAgADDwIAAQQFDwMABQ8CAAEPAgABBgMAAQYKAAEGAwABBgIAAQIJAAEPAQQCAAECAw8BAAEEDwABDwIAAQYDAAECCggBBAMAAQYCAAECBwABDwIAAQQCAAECAw8BAAEEEgABBgMADA8DAAEGAgABAgcAAQ8BAAEPAQQCAAECAgABDwIAEggBBAMADA8DAAEGAgABAgkAAQ8BBAIAAQICAAEPCAABDwUAAg8EAAEEEgABDwIAAQIKAAEEAgABAgsAAQ8FAAIPBQASCAEPAggBAA==","v":"AwABATUAAgEEAAEBNQACAQQAAQE1AAIBBAABARYAAQEBAAEBAQAdAQQAAQEWAAMBAQAOAQ0AAgEEAAkBAQAQAQEADgENAAIBCQAEAQEAAgEGAAIBAwADAQEAAwEYAAIBCQAEAQEAAgEGAAIBAwADAQEAAwEMAAsBAQACAQoAAgECAAIBBgACAQMAAwEBAAMBDAAEAQMABAEBAAIBCQAEAQEAAgEGAAIBAwAHAQEACgEBAAQBAwAEAQEAAgEJAAQBAQACAQYAAgELAAoBAQAEAQMABAEBAAIBCQAEAQEAAgEGAAIBCwAKAQEABAEBAAkBCgACAQIAAgEGAAIBCwAFAQMAAgEKAAIBAQACAQUAAgEBAAUBAQACAQYAAgELAAUBAwACAQoAAgEBAAIBBQAIAQEAAgEGAAIBDgACAQMAAgEKAAIBBQALAQEAAgEGAAIBDgACAQEAAQEBAAIBAQAIAQEAAgEFAAsBAQACAQYAAgEOAAIBAQAGAQQAAwEBAAIBBQAFAQcAAgEOAAIBAQABAQQAAgEBAAYBBAADAQEABQECAAQBCAACAQ4ABAEEAAIBAQAGAQQAAwEBAAUBAgAFAQcAAgEOAAQBBAACAQEAAgEFAAYBAQAFAQIABwEFAA0BAQABAQEABAEEAAIBAQACAQUABgEBAAUBAwAGAQUADwEBAAQBBAACAQEAAgEMAAUBAgALAQEAAwEJAAMBAQAEAQQAAgEBAAIBAQABAQEAAQEIAAUBAgAFAQEABQEBAAMBCQADAQEABAEEAAIBAQACAQEAAwEIAAUBAgAFAQEABQEBAAMBCQADAQEACgEBAAIBAQAFAQEACgECAAQBAgAFAQEAAwEFAAIBAgADAQgAAgECAAgBAQADAQUAAgECAAUBAQAFAQEAAwEFAAMBAQADAQgAAgECAAgBAQADAQUAAgECAAUBAQAFAQEAAwEFAAMBAQADAQgAAgECAAgBAQADAQUAAgECAAMBAQABAQEABQEBAAMBBQADAQEACAEBAAEBAQACAQcAAwEBAAQBAgAEAQIABQEBAAUBAQADAQUAAwEBAA4BBgADAQEABQEBAAQBAgAFAQEAAgEEAAMBBQADAQEAAgEBAAIBAQACAQEABQEGAAMBCQACAQMABAEBAAMBAwADAQUAAwEBAAIBAQACAQEAAgEBAAUBAQAIAQkAAgECAAUBAQACAQQACwEBAAIBAQACAQEAAgEBAAUBAQAIAQkAAgECAAUBAQACAQQACwEBAAIBAQACAQEAAgEHAAwBAQABAQEABAECAAUBEwACAQEAAgEBAAIBBwAMAQEABgECAAUBEwACAQEAAgEBAAIBBwAMAQEABgECAAUBEwACAQEAAgEBAAIBAQAFAQEABAEGAAIBAQADAQEAAgECABoBAQACAQEAAgEBAAIBAwAFAQYAAgEBAAMBAQACAQIAAwEVAAIBAQACAQEAAgEBAAMBAQAGAQYAAgEFAAIBAgADAQ8AAQEBAAIBAQADAQEAAgEBAAIBAQAKAQEABAEBAAIBBQACAQIAAwEPAAgBAQACAQEAAgEBAAoBAQAEAQEAAgEFAAIBAgADAQYAEQEBAAIBAQACAQEACgEBAAQBAQAJAQIAAwEGABEBAQACAQEAAgEBAAMBCAAEAQUABQECAAMBBgABAQoAAgEBAAMBAQACAQEAAgEBAAMBCAAEAQUABQECAAMBBgABAQoAAgEBAAMBAQACAQEAAgEBAAMBCAAEAQUABQECAAMBBgABAQoAAgEBAAMBAQACAQEAAgEBAAMBAQAVAQIACAEMAAIBCwADASwAAgELAAMBIQABAQoAAgELAAMBIQABAQoAAgELABkBCwABAQoAAgEKABoBCwABARsAAwEQAAIBCwABARsAAwEQAAIBCwABARsAAwEQAAIBBAARARIAAwEBAAwBAQABAQEAAgEEAAIBAwAFAQMABAESAAMBAQAOAQEAAgEEAAMBAQAHAQEABQESAAMBAQACAQkAAwEBAAIBBAAmAQEAAgEJAAMBAQACAQQADgEJAAEBCwADAQEAAgEJAAMBAQACAQQADgEJAAEBCwADAQEAAgEFAAMBAQADAQEAAgEEAAEBAwAKAQkAAQELAAMBAQACAQUAAwEBAAMBAQACAQQAAQEDAAMBAQACAQEAAwEHAAMBBQACAQEAAgEBAAMBAQACAQUAAwEBAAMBAQACAQwAAgELAAMBBQACAQEAAgEBAAMBAQACAQUAAwEBAAMBAQACAQwAAgELAAMBBQACAQEAAgEBAAMBAQACAQUAAwEBAAMBAQACAQwAAgELAAMBBQACAQEAAgEBAAMBAQAKAQEAAwEBAAIBDAACAQYADwEBAAIBAQADAQwAAwEBAAIBDAACAQYAEgEBAAMBDAADAQEAAgEMAAIBGQADAQwAAwEBAAIBDAACARkAEgEBAAIBDAACAS8A","fire":[[5,58]],"ports":[[33,12,63,9,1],[33,12,69,9,2],[36,3,0,11,33],[104,58,0,14,28]],"doorInfo":[{"cells":[[11,63,9,1,2],[12,63,9,1,2]],"branch":"","storyTransfer":true,"condition":"守卫仍在盘问时选择「逃跑」","label":"剧情移动 → 利德尔墓地"},{"cells":[[11,69,9,2,2],[12,69,9,2,2]],"branch":""},{"cells":[[3,0,11,33,8]],"branch":""},{"cells":[[57,0,14,28,8],[58,0,14,28,8]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"portRules":{"33/12/63":["clear","向守卫选择逃跑"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[646,15],[2768,15]],"AwABATUAAgEEAAEBNQACAQQAAQE1AAIBBAABARYAAQEBAAEBAQAdAQQAAQEWAAMBAQAOAQ0AAgEEAAkBAQAQAQEADgENAAIBCQAEAQEAAgEGAAIBAwADAQEAAwEYAAIBCQAEAQEAAgEGAAIBAwADAQEAAwEMAAsBAQACAQoAAgECAAIBBgACAQMAAwEBAAMBDAAEAQMABAEBAAIBCQAEAQEAAgEGAAIBAwAHAQEACgEBAAQBAwAEAQEAAgEJAAQBAQACAQYAAgELAAoBAQABAQEAAgEDAAQBAQACAQkABAEBAAIBBgACAQsACgEBAAQBAQAJAQoAAgECAAIBBgACAQsABQEDAAIBCgACAQEAAgEFAAIBAQAFAQEAAgEGAAIBCwAFAQMAAgEKAAIBAQACAQUACAEBAAIBBgACAQ4AAgEDAAIBCgACAQUACwEBAAIBBgACAQ4AAgEBAAEBAQACAQEACAEBAAIBBQALAQEAAgEGAAIBDgACAQEABgEEAAMBAQACAQUABQEHAAIBDgACAQEAAQEEAAIBAQAGAQQAAwEBAAUBAgAEAQgAAgEOAAQBBAACAQEABgEEAAMBAQAFAQIABQEHAAIBDgAEAQQAAgEBAAIBBQAGAQEABQECAAcBBQANAQEAAQEBAAQBBAACAQEAAgEFAAYBAQAFAQMABgEFAA8BAQAEAQQAAgEBAAIBDAAFAQIACwEBAAMBCQADAQEABAEEAAIBAQACAQEAAQEBAAEBCAAFAQIABQEBAAUBAQADAQkAAwEBAAQBBAACAQEAAgEBAAMBCAAFAQIABQEBAAUBAQADAQkAAwEBAAoBAQACAQEABQEBAAoBAgAEAQIABQEBAAMBBQACAQIAAwEIAAIBAgAIAQEAAwEFAAIBAgAFAQEABQEBAAMBBQADAQEAAwEIAAIBAgAIAQEAAwEFAAIBAgAFAQEABQEBAAMBBQADAQEAAwEIAAIBAgAIAQEAAwEFAAIBAgADAQEAAQEBAAUBAQADAQUAAwEBAAgBAQABAQEAAgEHAAMBAQAEAQIABAECAAUBAQAFAQEAAwEFAAMBAQAOAQYAAwEBAAUBAQAEAQIABQEBAAIBBAADAQUAAwEBAAIBAQACAQEAAgEBAAUBBgADAQkAAgEDAAQBAQADAQMAAwEFAAMBAQACAQEAAgEBAAIBAQAFAQEACAEJAAIBAgAFAQEAAgEEAAsBAQACAQEAAgEBAAIBAQAFAQEACAEJAAIBAgAFAQEAAgEEAAsBAQACAQEAAgEBAAIBBwAMAQEAAQEBAAQBAgAFARMAAgEBAAIBAQACAQcADAEBAAYBAgAFARMAAgEBAAIBAQACAQcADAEBAAYBAgAFARMAAgEBAAIBAQACAQEABQEBAAQBBgACAQEAAwEBAAIBAgAaAQEAAgEBAAIBAQACAQMABQEGAAIBAQADAQEAAgECAAMBFQACAQEAAgEBAAIBAQADAQEABgEGAAIBBQACAQIAAwEPAAEBAQACAQEAAwEBAAIBAQACAQEACgEBAAQBAQACAQUAAgECAAMBDwAIAQEAAgEBAAIBAQAKAQEABAEBAAIBBQACAQIAAwEGABEBAQACAQEAAgEBAAoBAQAEAQEACQECAAMBBgARAQEAAgEBAAIBAQADAQgABAEFAAUBAgADAQYAAQEKAAIBAQADAQEAAgEBAAIBAQADAQgABAEFAAUBAgADAQYAAQEKAAIBAQADAQEAAgEBAAIBAQADAQgABAEFAAUBAgADAQYAAQEKAAIBAQADAQEAAgEBAAIBAQADAQEAFQECAAcBDQACAQsAAwEsAAIBCwADASEAAQEKAAIBCwADASEAAQEKAAIBCwAZAQsAAQEKAAIBCgAaAQsAAQEbAAMBEAACAQsAAQEbAAMBEAACAQsAAQEbAAMBEAACAQQAEQESAAMBAQAMAQEAAQEBAAIBBAACAQMABQEDAAQBEgADAQEADgEBAAIBBAADAQEABwEBAAUBEgADAQEAAgEJAAMBAQACAQQAJgEBAAIBCQADAQEAAgEEAA4BCQABAQsAAwEBAAIBCQADAQEAAgEEAA4BCQABAQsAAwEBAAIBBQADAQEAAwEBAAIBBAABAQMACgEJAAEBCwADAQEAAgEFAAMBAQADAQEAAgEEAAEBAwADAQEAAgEBAAMBBwADAQUAAgEBAAIBAQADAQEAAgEFAAMBAQADAQEAAgEMAAIBCwADAQUAAgEBAAIBAQADAQEAAgEFAAMBAQADAQEAAgEMAAIBCwADAQUAAgEBAAIBAQADAQEAAgEFAAMBAQADAQEAAgEMAAIBCwADAQUAAgEBAAIBAQADAQEACgEBAAMBAQACAQwAAgEGAA8BAQACAQEAAwEMAAMBAQACAQwAAgEGABIBAQADAQwAAwEBAAIBDAACARkAAwEMAAMBAQACAQwAAgEZABIBAQACAQwAAgEvAA=="]},"guideSites":[[10,41,"捷径拉杆","35/41","从西南侧篝火向东进入庭园，穿过东半区后向北折返，再一路向西经过「前方，有捷径。」助言，调查拉杆并选「是」。"],[3,54,"小红帽","35/72","从庭园南侧篝火出发。"]],"landmarks":[[10,41,"捷径拉杆（连通篝火区）"]],"walkways":{"bands":{"0":0,"1":0,"31":1,"71":1,"100":1},"variants":[{"lines":[[117,118],[303,309],[697,702],[715,717],[787,789],[844,847],[1001,1002],[1075,1077],[1476,1477],[1541,1545],[1564,1565],[1765,1776],[2140,2151],[2225,2245],[2259,2260],[2318,2319],[2364,2365],[2376,2378],[2419,2424],[2471,2479],[2511,2517],[2976,2978],[3243,3244],[3364,3365],[3425,3458],[4091,4092],[63,303],[117,717],[309,789],[697,1477],[702,1002],[715,1075],[787,847],[844,1564],[1001,1541],[1077,2517],[1476,1776],[1545,2145],[1565,2225],[1765,2365],[2140,2260],[2151,2511],[2259,2319],[2318,2378],[2364,2424],[2376,2976],[2419,2479],[2978,3458],[3244,3364],[3365,3425]],"seams":[],"caps":[[3,63],[58,118],[2470,2471],[3485,3425],[4152,4092]],"jumps":[],"fires":[[3485,3425]],"sites":[[2470,2471],[2470,2471],[3243,3243]],"destinations":[[1,4152,4092],[2,3,63],[3,58,118]],"arrivals":[[63,63],[117,117],[4091,4091]],"gates":[]},{"lines":[[117,118],[303,309],[697,702],[715,717],[787,789],[844,847],[1001,1002],[1075,1077],[1476,1477],[1541,1545],[1564,1565],[1765,1776],[2140,2151],[2225,2245],[2259,2260],[2318,2319],[2364,2365],[2376,2378],[2419,2424],[2471,2479],[2511,2517],[2976,2978],[3243,3244],[3364,3365],[3425,3458],[4091,4092],[63,303],[117,717],[309,789],[697,1477],[702,1002],[715,1075],[787,847],[844,1564],[1001,1541],[1077,2517],[1476,1776],[1545,2145],[1565,2225],[1765,2365],[2140,2260],[2151,2511],[2259,2319],[2318,2378],[2364,2424],[2376,2976],[2419,2479],[2978,3458],[3244,3364],[3365,3425],[3432,3732]],"seams":[],"caps":[[3,63],[58,118],[2470,2471],[3485,3425],[3792,3732],[4152,4092]],"jumps":[],"fires":[[3485,3425]],"sites":[[2470,2471],[2470,2471],[3243,3243]],"destinations":[[0,3792,3732],[1,4152,4092],[2,3,63],[3,58,118]],"arrivals":[[63,63],[117,117],[4091,4091]],"gates":[]}]},"gateNotes":[[10,46,"篝火捷径通道","初访时通道断开。沿庭园迷宫绕行到上方 (10, 41) 拉下拉杆后，此处接通，可直接从南侧篝火区北上缩短去红城的路程。",[35,10,41]]]},
"36": {"n":"红城 · 正门","w":25,"h":35,"g":"BQ8FAAgPAQALDwEADA8BABgPAQAWDwEAAQ8BAAsPAgAJDwEAAQ8BABEPAQAGDwEADA8BAAIPAQABDwIABQ8BAAsPCQABDwEADg8JAAEPAQAYDwEABA8BABgPAQAHDwEADg8FABQPBQAHDwEACw8GAAUPAQABDwEAAg8CAAMPAgACDwYADA8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DAA4PAQADDwEAAQ8HAAEPAQABDwEAAQ8BAAEPAQAEDwEAAw8BAAEPBwABDwEAAQ8BAAEPAQABDwEABA8VAAQPAQABDwEAAQ8BAAEPBwABDwEAAQ8BAAMPAQAEDwEAAQ8BAAEPAQABDwcAAQ8BAAEPAQADDwEAAg8FCAEMAQABCgMPAQADDwEMAQABCgcIBQABBAEAAQIDDwEAAw8BBAEAAQIHAAYPAQAEDwEABA8BAA4PAQAEDwEABA8BAA4PCwAIDwoIAQwBAAEKDAgKAAEEAQABAgwACQ8BAAEEAQABAgEACw8=","v":"9QABARgAAQEWAAUBFAAFARMABgETAAYBDAADARYAAwEWAAMBFgADARYAAwEWAAMBFgADAQ4AAQEDAAEBAQAHAQEAAQEBAAEBAQABAQEAAQEEAAEBAwABAQEABwEBAAEBAQABAQEAAQEBAAEBBAAVAQQAAQEBAAEBAQABAQEABwEBAAEBAQABAQMAAQEEAAEBAQABAQEAAQEBAAcBAQABAQEAAQEDAAEBCAABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgALARMAAQEYAAEBGAABAQ0A","fire":[[11,24]],"ports":[[35,11,34,3,1],[135,11,15,14,33],[134,20,9,32,38]],"doorInfo":[{"cells":[[11,34,3,1,2]],"branch":""},{"cells":[[11,15,14,33,8]],"branch":""},{"cells":[[20,9,32,38,0]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[186,15]],"9QABARgAAQEWAAUBFAAFARMABgETAAYBDAADARYAAwEWAAMBFgADARYAAwEWAAMBFgADAQ4AAQEDAAEBAQAHAQEAAQEBAAEBAQABAQEAAQEEAAEBAwABAQEABwEBAAEBAQABAQEAAQEBAAEBBAAVAQQAAQEBAAEBAQABAQEABwEBAAEBAQABAQMAAQEEAAEBAQABAQEAAQEBAAcBAQABAQEAAQEDAAEBCAABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgABAQQAAQEEAAEBDgALARMAAQEYAAEBGAABAQ0A"],"1":[[[346,15]],"9QABARgAAQEWAAUBFAAFARMABAEBAAEBEwAGAQwAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEOAAEBAwABAQEABwEBAAEBAQABAQEAAQEBAAEBBAABAQMAAQEBAAcBAQABAQEAAQEBAAEBAQABAQQAFQEEAAEBAQABAQEAAQEBAAcBAQABAQEAAQEDAAEBBAABAQEAAQEBAAEBAQAHAQEAAQEBAAEBAwABAQgAAQEEAAEBBAABAQ4AAQEEAAEBBAABAQ4AAQEEAAEBBAABAQ4AAQEEAAEBBAABAQ4ACwETAAEBGAABARgAAQENAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[585,586],[635,636],[386,586],[585,635],[636,836]],"seams":[],"caps":[[245,270],[611,586],[861,836]],"jumps":[],"fires":[[611,586]],"sites":[],"destinations":[[0,861,836],[1,386,386],[2,245,270]],"arrivals":[[245,270],[386,386],[836,836]],"gates":[]}]}},
"37": {"n":"血泪之池 · 主池","w":65,"h":65,"g":"4A8DAD8PAQAwDwQAAg8IAAEPAwABDwkAAg8HAAIPCwAPDwMAAQ8KAAEPAwABDxcAAQ8EAAIPAQACDwQAAQ8BAAEPFAABDwMAAQ8fAAIPAQABDwIAAQ8BAAEPBwABDwYAAQ8CAAIPAQABDwMAAQ8FAAEPCQABDwQAAQ8HAAEPAgACDwQAAQ8BAAEPFAABDwMAAQ8LAAIPCwABDwYAAg8EAAEPAQABDwEAAQ8DAAEPDgABDwMAAQ8IAAEPFgACDwMAAg8BAAEPCwABDwQAAQ8DAAEPAwABDwEAAg8JAAEPCgABDwcAAg8EAAEPAQABDwYAAQ8NAAEPAwABDxQAAQ8JAAIPBQABDwEAAQ8RAAEPAgABDwMAAQ8gAAYPAQAMDwQABg8DABUPAwAJDwEAAg8WAAEPKQABDxYAAQ8pAAEPFgABDykAAQ8WAAEPKQABDwMADQ8GABwPAwAMDy0AAQ8KAAEPBAABDwIAAQ8GAAIPCQABDysAAQ8CAAEPAwADDxYAAQ8FAAIPDwABDwkAAQ8CAAEPAwABDyQAAQ8UAAEPAgABDwMAAQ8DAAEPBQABDwMAAQ8rAAEPAgABDwMAAQ8QAAEPCgABDwoAAQ8DAAEPAgACDwMAAQ8GAAQPAwABDzcAAQ8BAAEPAgABDwMAAQ85AAEPAgABDwMAAw8CAAEPGgACDwIAAQ8VAAEPAgABDwMAAQ8SAAEPAQACDxAAAQ8SAAEPAgABDwMAAQ8ZAAEPEQABDwMAAQ8FAAIPAgABDwIAAQ8DAAEPBwACDwQAAQ8RAAEPGQABDwIAAQ8DAAEPFwABDxwAAQ8EAAEPAgABDwMAAQ8BACYPAQASDwEAAg8DADsPAgABDwMAAQ8BADkPAQACDwMABQ8DADMPAgABDwMAAQ8BAAQPAQA0DwEAAg8DAAMPAQABDwMAAQ8CAAoPAgAIDwEABA8HAAIPCgACDwEAAQ8CAAEPAwABDwEAAQ8JAAIPAQAFDwQABg8PAAIPBQABDwQAAg8BAAIPAwAEDxMAAQ8MAAEPDQACDwIAAQ8BAAMPAgABDwMAAQ8BAAEPBwABDwMAAg8pAAIPAQACDwMAAw8BAAEPGAACDxkAAw8CAAEPAwABDwEAAQ8PAAEPGwABDwQAAQ8BAAIPAgACDwEAAg8DAAMPEQACDwQAAQ8dAAMPAgABDwMAAQ8BAAEPBwABDxQAAQ8ZAAIPAQACDwMAAw8iAAEKAQgBDAwAAg8CAAMPAgABDwMAAQ8BAAEPNAAEDwEAAg8DAAQPMgAFDwIAAQ8DAAEPAQABDy4AAg8CAAYPAQACDwMAAw8xAAcPAgABDwMAAQ8BAAEPBAABDwIAAg8RAAEPFQAIDwEAAg8DAAMPEAABDx4ACQ8CAAEPAwABDwEAAQ8nAAEPCAAIDwEAAg8DAAUPHAABDxAACQ8CAAEPAwABDwEAAQ8GAAgPAwACDx0AAg8EAAIPAQACDwMAAw8FAAgPLQABDwMAAQ8BAAEPAwABDwIACA8rAAIPAwADDw8AAg8dAAQPBAACDwIAAQ8DAAEPAQABDwcAAQ8JAAEPDwABDwsACw8BAAIPAwADDygAAg8EAAoPAgABDwMAAQ8BAAEPAQACDxEAAg8CAAEPFQAKDwEAAg8DAAcPBAAIDyAACA8CAAEPAwABDwEAAQ8BABIPBAAUDwYABw8BAAIPAwA7Dw==","v":"4AADAT8AAQEwAAQBAgAIAQEAAwEBAAkBAgAHAQIACwEPAAMBAQAKAQEAAwEBABcBAQAEAQIAAQECAAQBAQABAQEAFAEBAAMBAQAfAQIAAQEBAAIBAQABAQEABwEBAAYBAQACAQIAAQEBAAMBAQAFAQEACQEBAAQBAQAHAQEAAgECAAQBAQABAQEAFAEBAAMBAQALAQIACwEBAAYBAgAEAQEAAQEBAAEBAQADAQEADgEBAAMBAQAIAQEAFgECAAMBAgABAQEACwEBAAQBAQADAQEAAwEBAAEBAgAJAQEACgEBAAcBAgAEAQEAAQEBAAYBAQANAQEAAwEBABQBAQAJAQIABQEBAAEBAQARAQEAAgEBAAMBAQAgAQYAAQEMAAQBBgADARUAAwEMABYBAQAnAQMAFgEBACcBAwAWAQEAJwEDABYBAQAnAQMAAwENAAYBHAADAQwALQEBAAoBAQAEAQQABgECAAkBAQArAQQAAwEDABYBAQAFAQIADwEBAAkBBAADAQEAJAEBABQBBAADAQEAAwEBAAUBAQADAQEAKwEEAAMBAQAQAQEACgEBAAoBAQADAQEAAgECAAMBAQAGAQQAAwEBADcBAQABAQQAAwEBADkBBAADAQMAAgEBABoBAgACAQEAFQEEAAMBAQASAQEAAQECABABAQASAQQAAwEBABkBAQARAQEAAwEBAAUBAgACAQQAAwEBAAcBAgAEAQEAEQEBABkBBAADAQEAFwEBABwBAQAEAQQAAwEBAAEBJgABARUAAwE+AAMBPgADAQUAAwE2AAMBBgABATcAAwEDAAEBAQADAQEAAgEKAAIBCAABAQQABwECAAoBBwADAQMACQECAAEBBQAEAQYADwECAAUBAQAEAQUAAwEEABMBAQAMAQEADQECAAIBAQABAQYAAwEDAAcBAQADAQIAKQEFAAMBAwABAQEAGAECABkBBgADAQMADwEBABsBAQAEAQEAAQECAAIBBQADAQMAEQECAAQBAQAdAQYAAwEDAAcBAQAUAQEAGQEFAAMBAwAxAQIAAgEGAAMBAwA0AQcAAwEEADIBCAADAQMALgECAAIBCQADAQMAMQEKAAMBAwAEAQEAAgECABEBAQAVAQsAAwEDABABAQAeAQwAAwEDACcBAQAIAQsAAwEFABwBAQAQAQwAAwEDAAYBCAADAQIAHQECAAQBBQADAQMABQEIACsBAwADAQMAAwEBAAIBCAAqAQMAAwEDAA8BAgAdAQQABAEFAAMBAwAHAQEACQEBAA8BAQALAQ4AAwEDACgBAgAEAQ0AAwEDAAEBAgARAQIAAgEBABUBDQADAQcABAEIACABCwADARYABAEUAAYBCgADATsA","fire":[[23,16]],"ports":[[37,0,13,63,13],[37,64,13,0,13],[33,64,57,1,89],[63,12,37,18,53],[63,30,4,44,4],[65,4,64,21,1],[64,64,17,1,14]],"doorInfo":[{"cells":[[0,13,63,13,0]],"branch":""},{"cells":[[64,13,0,13,6]],"branch":""},{"cells":[[64,56,1,89,6],[64,57,1,89,6]],"branch":""},{"cells":[[12,37,18,53,8]],"branch":""},{"cells":[[30,4,44,4,2]],"branch":""},{"cells":[[3,64,21,1,2],[4,64,21,1,2],[5,64,21,1,2]],"branch":""},{"cells":[[64,15,1,14,6],[64,16,1,14,6],[64,17,1,14,6],[64,18,1,14,6]],"branch":""}],"falls":[{"k":"safe","p":[[46,34]],"t":[0,0,5]}],"tone":[-34,-34,-34,0],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[3034,15]],"4AADAT8AAQEwAAQBAgAIAQEAAwEBAAkBAgAHAQIACwEPAAMBAQAKAQEAAwEBABcBAQAEAQIAAQECAAQBAQABAQEAFAEBAAMBAQAfAQIAAQEBAAIBAQABAQEABwEBAAYBAQACAQIAAQEBAAMBAQAFAQEACQEBAAQBAQAHAQEAAgECAAQBAQABAQEAFAEBAAMBAQALAQIACwEBAAYBAgAEAQEAAQEBAAEBAQADAQEADgEBAAMBAQAIAQEAFgECAAMBAgABAQEACwEBAAQBAQADAQEAAwEBAAEBAgAJAQEACgEBAAcBAgAEAQEAAQEBAAYBAQANAQEAAwEBABQBAQAJAQIABQEBAAEBAQARAQEAAgEBAAMBAQAgAQYAAQEMAAQBBgADARUAAwEMABYBAQAnAQMAFgEBACcBAwAWAQEAJwEDABYBAQAnAQMAAwENAAYBHAADAQwALQEBAAoBAQAEAQQABgECAAkBAQArAQQAAwEDABYBAQAFAQIADwEBAAkBBAADAQEAJAEBABQBBAADAQEAAwEBAAUBAQADAQEAKwEEAAMBAQAQAQEACgEBAAoBAQADAQEAAgECAAMBAQAGAQQAAwEBADcBAQABAQQAAwEBADkBBAADAQMAAgEBABoBAgACAQEAFQEEAAMBAQASAQEAAQECABABAQASAQQAAwEBABkBAQARAQEAAwEBAAUBAgACAQQAAwEBAAcBAgAEAQEAEQEBABkBBAADAQEAFwEBABwBAQAEAQQAAwEBAAEBJgABARUAAwE+AAMBPgADAQUAAwE2AAMBBgABATcAAwEDAAEBAQADAQEAAgEKAAIBCAABAQQABwECAAoBBwADAQMACQECAAEBBQAEAQYADwECAAUBAQAEAQUAAwEEABMBAQAMAQEADQECAAIBAQABAQYAAwEDAAcBAQADAQIAKQEFAAMBAwABAQEAGAECABkBBgADAQMADwEBABsBAQAEAQEAAQECAAIBBQADAQMAEQECAAQBAQAdAQYAAwEDAAcBAQAUAQEAGQEFAAMBAwAjAQEADQECAAIBBgADAQMANAEHAAMBBAAyAQgAAwEDAC4BAgACAQkAAwEDADEBCgADAQMABAEBAAIBAgARAQEAFQELAAMBAwAQAQEAHgEMAAMBAwAnAQEACAELAAMBBQAcAQEAEAEMAAMBAwAGAQgAAwECAB0BAgAEAQUAAwEDAAUBCAArAQMAAwEDAAMBAQACAQgAKgEDAAMBAwAPAQIAHQEEAAQBBQADAQMABwEBAAkBAQAPAQEACwEOAAMBAwAoAQIABAENAAMBAwABAQIAEQECAAIBAQAVAQ0AAwEHAAQBCAAgAQsAAwEWAAQBFAAGAQoAAwE7AA=="],"1":[[[2498,15]],"4AADAT8AAQEwAAQBAgAIAQEAAwEBAAkBAgAHAQIACwEPAAMBAQAKAQEAAwEBABcBAQAEAQIAAQECAAQBAQABAQEAFAEBAAMBAQAfAQIAAQEBAAIBAQABAQEABwEBAAYBAQACAQIAAQEBAAMBAQAFAQEACQEBAAQBAQAHAQEAAgECAAQBAQABAQEAFAEBAAMBAQALAQIACwEBAAYBAgAEAQEAAQEBAAEBAQADAQEADgEBAAMBAQAIAQEAFgECAAMBAgABAQEACwEBAAQBAQADAQEAAwEBAAEBAgAJAQEACgEBAAcBAgAEAQEAAQEBAAYBAQANAQEAAwEBABQBAQAJAQIABQEBAAEBAQARAQEAAgEBAAMBAQAgAQYAAQEMAAQBBgADARUAAwEMABYBAQAnAQMAFgEBACcBAwAWAQEAJwEDABYBAQAnAQMAAwENAAYBHAADAQwALQEBAAoBAQAEAQQABgECAAkBAQArAQQAAwEDABYBAQAFAQIADwEBAAkBBAADAQEAJAEBABQBBAADAQEAAwEBAAUBAQADAQEAKwEEAAMBAQAQAQEACgEBAAoBAQADAQEAAgECAAMBAQAGAQQAAwEBADcBAQABAQQAAwEBADkBBAADAQMAAgEBABoBAgACAQEAFQEEAAMBAQASAQEAAQECABABAQASAQQAAwEBABkBAQARAQEAAwEBAAUBAgACAQQAAwEBAAcBAgAEAQEAEQEBABkBBAADAQEAFwEBABwBAQAEAQQAAwEBAAEBJgABARUAAwE+AAMBPgADAQUAAwE2AAMBBgABATcAAwEDAAEBAQADAQEAAgEKAAEBCQABAQQABwECAAoBBwADAQMACQECAAEBBQAEAQYADwECAAUBAQAEAQUAAwEEABMBAQAMAQEADQECAAIBAQABAQYAAwEDAAcBAQADAQIAKQEFAAMBAwABAQEAGAECABkBBgADAQMADwEBABsBAQAEAQEAAQECAAIBBQADAQMAEQECAAQBAQAdAQYAAwEDAAcBAQAUAQEAGQEFAAMBAwAxAQIAAgEGAAMBAwA0AQcAAwEEADIBCAADAQMALgECAAIBCQADAQMAMQEKAAMBAwAEAQEAAgECABEBAQAVAQsAAwEDABABAQAeAQwAAwEDACcBAQAIAQsAAwEFABwBAQAQAQwAAwEDAAYBCAADAQIAHQECAAQBBQADAQMABQEIACsBAwADAQMAAwEBAAIBCAAqAQMAAwEDAA8BAgAdAQQABAEFAAMBAwAHAQEACQEBAA8BAQALAQ4AAwEDACgBAgAEAQ0AAwEDAAEBAgARAQIAAgEBABUBDQADAQcABAEIACABCwADARYABAEUAAYBCgADATsA"]},"inlets":[{"points":[[45,46]],"sources":[[74,12,12]]},{"points":[[6,7]],"sources":[[136,32,15]]}],"guideSites":[[44,46,"渡渡的赛跑","37/53","从瀑布落地后往墓地这一侧走，找赛跑中的渡渡。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[355,356],[900,908],[979,999],[1006,1030],[1158,1168],[1324,1347],[1349,1353],[1412,1414],[2482,2483],[2548,2552],[2617,2628],[2693,2707],[3033,3035],[3097,3098],[3100,3109],[3304,3305],[3630,3631],[3696,3703],[356,1006],[461,981],[900,1160],[979,4099],[999,1324],[1103,1168],[1158,1353],[1347,1412],[1349,1414],[2483,2548],[2552,2617],[2628,2693],[2707,3097],[3033,3098],[3035,3100],[3109,3304],[3305,3630],[3631,3696],[3703,3768]],"seams":[],"caps":[[290,355],[845,846],[909,908],[1063,998],[1169,1168],[2417,2482],[3769,3768],[4164,4099]],"jumps":[],"fires":[[1063,998]],"sites":[[3034,3034]],"destinations":[[0,845,846],[1,909,908],[2,3769,3768],[3,2417,2482],[4,290,355],[5,4164,4099],[6,1169,1168]],"arrivals":[[355,355],[461,461],[845,846],[908,908],[1103,1103],[2482,2482],[3035,3035],[3703,3703],[4099,4099]],"gates":[3034]},{"lines":[[355,356],[900,908],[979,999],[1006,1030],[1158,1168],[1324,1347],[1349,1353],[1412,1414],[2482,2483],[2548,2552],[2617,2628],[2693,2707],[3033,3035],[3097,3098],[3100,3109],[3304,3305],[3630,3631],[3696,3703],[356,1006],[461,981],[900,1160],[979,4099],[999,1324],[1103,1168],[1158,1353],[1347,1412],[1349,1414],[2483,2548],[2552,2617],[2628,2693],[2707,3097],[3033,3098],[3035,3100],[3109,3304],[3305,3630],[3631,3696],[3703,3768]],"seams":[],"caps":[[290,355],[845,846],[909,908],[1063,998],[1169,1168],[2417,2482],[3769,3768],[4164,4099]],"jumps":[],"fires":[[1063,998]],"sites":[[3034,3034]],"destinations":[[0,845,846],[1,909,908],[2,3769,3768],[3,2417,2482],[4,290,355],[5,4164,4099],[6,1169,1168]],"arrivals":[[355,355],[461,461],[845,846],[908,908],[1103,1103],[2482,2482],[3035,3035],[3703,3703],[4099,4099]],"gates":[]}]}},
"38": {"n":"胞子之森 · 中央","w":80,"h":41,"g":"EAABBBsPAQICAAEEFw8DAAYPDwABBBwPAQICAAEEAQAWDwMABg8MAAEEAQ8BAgEEAQ8bAAECAQABBBgPAwAGDwkAAQQGDxUAAg8FAAEPAQIBBAMPAQATDwQABg8HAAEEBQ8BAAIPFAABDwcAAw8BABMPBwAGDwUAAQQEDxAAAQ8KAAEPBwACDwMABw8FAAIPAgABDwcABg8EAAEEAw8LAAEPAQABDxUAAQ8JAAIPEwAGDwMAAQQCD0QABg8DAAEEAQ8HAAIPPAAGDwMAAQQBDw4AAQ8DAAEPMgACDwEAAg8DAAEEAQ8kAAIPBAACDxoABQ8CAAEEAg8FAAEPJwAIDxEABg8BAAEEAQ8dAAEPDwALDw8ABg8BAAEEAgACDwwAAQ8SAAEPBQABDwQADQ8DAAEPCQAGDwEAAQQHAAEPKAANDwwABw8WAAoPEgALDw0ABg8FAAEPEAALDwMAAQ8HAAEPBgALDwQAAQ8EAAIPAQAEDxYADQ8OAAIPAwABDwEACQ8LAAQPDQACDwYADw8VAAgPCgAFDwEIAQwTAA8PBwABDw4ABw8IAAcPAQABBBMADw8RAAEPBAAHDwcACA8BAAEECwABDwcADw8DAAEPEwAGDwcACA8BAAEEEwAPDwoAAQ8CAAEPCQAGDwYACQ8BAAEEBwADDwoADg8GAAEPEAAGDwcACA8CAAEMBgADDwIAAQ8HAA4PEQABDwQABg8JAAcPAgABBA0AAg8EAA0PCwABDwoABg8LAAYPAgABBBQADA8NAAEPBwAHDwsABg8CAAEECAACDwoAAg8BAAcPBgABDw4AAQ8BAAYPDQAFDwIAAQQLAAEPHAABDwsAAw8BAAIPDgAFDwIAAQQFAAIPKQABDwMAAw8BAAIPDwAEDwIAAQQcAAEPFwAEDw4AAQ8CAAQPAwABDDIABQ8EAAIPAwABDwcABA8EAAEMFgABDwYAAQ8HAAEPAwABDwMAAg8CAAQPAQABDwgAAw8FAAQPBAABBAgAAw8KAAEPBAABDxYABA8JAAYPAwAEDwUAAQwDAAIPKwAFDwcADg8GAAEMBAABDygACA8EAAcPAQACDwEABQ8HAAEMAgABDxwAAg8NAAcPAgAFDwEAAg8BAAIPAQAFDwgAAQgBDAUAAg8iAAEPAgABCgEMBQ8DABAPCgABDB4AAg8LAAECAQQBAAQPAwAQDwsAAQwHAAEKBAgBDAQAAQoBDBQAAQoCCAIAAQwEDwMAEA8MAAcIBgABDAIAAQoCABQIBQABBAQPAwAQDw==","v":"RwADAU0AAwEXABsBGwADARYAFQECAAUBGgAEARMAAQECABQBAQAHAQMAAQETAAcBEAAQAQEACgEBAAcBAgADAQcABQECAAIBAQAHAQ4ACwEBAAEBAQAVAQEACQECABMBDABEAQsABwECADwBCwAOAQEAAwEBADIBCgAkAQIABAECABoBCgAFAQEAJwEIABEBCQAdAQEADwELAA8BCAACAQIADAEBABIBAQAFAQEABAENAAMBAQAJAQgABwEBACgBDQAMAQcAFgEKABIBCwANAQYABQEBABABCwADAQEABwEBAAYBCwAEAQEABAECAAEBBAAWAQ0ADgECAAMBAQABAQkACwEEAA0BAgAGAQ8AFQEIAAoBBwATAQ8ABwEBAA4BBwAIAQkAEwEPABEBAQAEAQcABwEKAAsBAQAHAQ8AAwEBABMBBgAHAQoAEwEPAAoBAQACAQEACQEGAAYBCwAHAQMACgEOAAYBAQAQAQYABwELAAYBAwACAQEABwEOABEBAQAEAQYACQEKAA0BAgAEAQ0ACwEBAAoBBgALAQkAFAEMAA0BAQAHAQcACwEJAAgBAgAKAQIAAQEHAAYBAQAOAQEAAQEGAA0BCAALAQEAHAEBAAsBBgAOAQgABQECACkBAQADAQYADwEHABwBAQAXAQQADgEBAAIBCAAyAQUABAECAAMBAQAHAQkAFgEBAAYBAQAHAQEAAwEBAAMBAgACAQQAAQEBAAgBAwAFAQkACAEDAAoBAQAEAQEAFgEEAAkBBgADAQoAAwECACsBBQAHARUABAEBACgBCAAEARgAAgEBABwBAgANAQcAAgEbAAUBAgAiAQEAAgEHAAMBGwAeAQIACwEHAAMBHAAHAQYABAECABQBCgADASoAAgEhAAMBEAA=","fire":[[68,18]],"ports":[[64,62,40,22,1],[72,27,40,10,1],[73,0,18,38,17],[71,72,0,17,38]],"doorInfo":[{"cells":[[61,40,22,1,2],[62,40,22,1,2],[63,40,22,1,2]],"branch":""},{"cells":[[26,40,9,1,2],[27,40,10,1,2]],"branch":""},{"cells":[[0,17,38,17,4],[0,18,38,17,4]],"branch":""},{"cells":[[71,0,17,38,8],[72,0,17,38,8],[73,0,17,38,8]],"branch":""}],"falls":[],"tone":[50,50,0,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1817,15],[2634,15]],"RwADAU0AAwEXABsBGwADARYAFQECAAUBGgAEARMAAQECABQBAQAHAQMAAQETAAcBEAAQAQEACgEBAAcBAgADAQcABQECAAIBAQAHAQ4ACwEBAAEBAQAVAQEACQECABMBDABEAQsABwECADwBCwAOAQEAAwEBADIBCgAkAQIABAECABoBCgAFAQEAJwEIABEBCQAdAQEADwELAA8BCAACAQIADAEBABIBAQAFAQEABAENAAMBAQAJAQgABwEBACgBDQAMAQcAFgEKABIBCwANAQYABQEBABABCwADAQEABwEBAAYBCwAEAQEABAECAAEBBAAWAQ0ADgECAAMBAQABAQkACwEEAA0BAgAGAQ8AFQEIAAoBBwATAQ8ABwEBAA4BBwAIAQkAEwEPABEBAQAEAQcABwEKAAsBAQAHAQ8AAwEBABMBBgAHAQoAEwEPAAoBAQACAQEABwEBAAEBBgAGAQsABwEDAAoBDgAGAQEAEAEGAAcBCwAGAQMAAgEBAAcBDgARAQEABAEGAAkBCgANAQIABAENAAsBAQAKAQYACwEJABQBDAANAQEABwEHAAsBCQAIAQIACgECAAEBBwAGAQEADgEBAAEBBgANAQgACwEBABwBAQALAQYADgEIAAUBAgApAQEAAwEGAA8BBwAcAQEAFwEEAA4BAQACAQgAMgEFAAQBAgADAQEABwEJABYBAQAGAQEABwEBAAMBAQADAQIAAgEEAAEBAQAIAQMAAwEBAAEBCQAIAQMACgEBAAQBAQAWAQQACQEGAAMBCgADAQIAKwEFAAcBFQAEAQEAKAEIAAQBGAACAQEAHAECAA0BBwACARsABQECACIBAQACAQcAAwEbAB4BAgALAQcAAwEcAAcBBgAEAQIAFAEKAAMBKgACASEAAwEQAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[151,152],[310,311],[389,390],[848,869],[916,928],[1425,1429],[1441,1452],[1532,1540],[1860,1861],[1984,1985],[2035,2036],[2063,2064],[2101,2102],[2193,2195],[2222,2223],[2262,2273],[2667,2668],[3146,3147],[151,311],[310,390],[389,1429],[848,928],[916,2036],[1361,1441],[1425,1985],[1452,1532],[1540,1860],[1861,2101],[1984,2064],[2035,2195],[2063,2223],[2102,2262],[2193,2273],[2222,3182],[2268,2668],[2667,3147]],"seams":[],"caps":[[72,152],[1440,1441],[1508,1428],[3227,3147],[3262,3182]],"jumps":[],"fires":[[1508,1428]],"sites":[],"destinations":[[0,3262,3182],[1,3227,3147],[2,1440,1441],[3,72,152]],"arrivals":[[152,152],[1361,1361],[3146,3146],[3147,3147],[3182,3182]],"gates":[]}]}},
"39": {"n":"茸村","w":55,"h":45,"g":"JgABBAYAAQINAAEECQ8BAgYAAQQRDwYAAQINAAEEFg8BAAsPBgACDwECCgABBCMPBgADDwECCQABBBIPBQAMDwYABA8BAgcAAQQQDwgADA8GAAUPAQIFAAEEJQ8JAAIPAQIFAAEEAg8BAB0PDwACDwECBAABBAMADg8HAAIPFgACDwECAgABBAEPAwAODx8AAg8BAgIAAQQDDy8AAg8BAgEAAQQEDw8AAg8eAAEPAQIBAAEEBg8tAAEPAQIBAAEEBg8HAAIPGwAFDwUAAQIBAAEEBg8cAAEPBAAIDwUAAQICAAEMCgAEDxIADg8FAAECAgABBAIABA8EAAcPDwAODwUAAQIDAAEMAQAEDwQABw8CAAIPCwANDwYAAQIDAAEEAQAEDwQABw8KAAQPAQAODwUAAQIDAAEEAQAEDwQABA8EAAIPBAAHDwEADg8FAAECAwABBAEABA8EABUPAwACDwEAAg8CAAUPBQABAgMAAQQCAAQPAgAWDwQAAQ8BAAEPAQACDwoAAQIDAAEEAQAFDwIAFg8UAAECAwABBAEABQ8CAAkPAQAEDwgAAg8QAAIPAQIDAAEECAAGDwUAAw8cAAECBAABDAEABA8CAAMPAQACDwcABA8OAAIPCQABAgQAAQQBAAQPDgAGDwsAAQ8MAAECAwABBAYPDgAGDwEAAg8IAA0PAQIDAAEEBg8OAAYPCwABDwEAAw8BAAcPAQIDAAEEDgARDwEAAw8CAAEPAQADDwcAAQ8BAgMAAQQGDwcAEg8BAAMPAgACDwEAAQ8IAAEPAQIDAAEEBg8HABcPAQABDwYAAg8DAAEPAQIDAAEEBg8HABIPEQABDwEKBAABBAgPBQAUDw8AAQoGAAEMBwACDxwAAQ8CAAIPBAABDwECBgABBAQAAg8cAAIPCAABDwIAAQIHAAEMAQACDwMAAg8lAAEKCAABBCoAAg8BCgoAAQwEDwYAAg8cAAEPAQABDwECCwACCAEMAQAFDwMAAg8CAAQPEQACDwMAAQ8BAg4ACQgBDAMABA8DAAEKAwgBDA0AAQ8BChkACggFAAEMDQABAikAAggBDAUAAQoECC0AAQwDAAEKMgABBAMAAQIMAA==","v":"JwAGATEABgExAAYBMQAGATEABgExAAYBMQAJAQsAAQEdAA8BCAADAQ4ABwECABYBBwADAQ4AHwEJAC8BCQAPAQIAHgEKAC0BCgAHAQIAGwEFAAUBCQAcAQEABAEIAAUBBAAKAQQAEgEOAAUBBAACAQQABAEHAA8BDgAFAQUAAQEEAAQBBwACAQIACwENAAYBBQABAQQABAEHAAoBBAABAQ4ABQEFAAEBBAAEAQQABAECAAQBBwABAQ4ABQEFAAEBBAAEARUAAwECAAEBCQAFAQUAAgEEAAIBFgAEAQEAAQEBAAEBAgAKAQUAAQEFAAIBFgAUAQUAAQEFAAIBCQABAQQACAECABABBwAIAQYABQEDABwBBgABAQQAAgEDAAEBAgAHAQQADgECAAkBBgABAQQADgEGAAsBAQAMAQsADgEGAAEBAgAIARgADgEGAAsBBQABAQwADgERAAEBAwACAQUABwEMAAcBEgABAQMAAgECAAEBAQAIAQwABwEXAAEBAQAGAQIAAwEMAAcBEgARAQ8ABQEUAA8BCAAHAQIAHAEBAAIBAgAEAQkABAECABwBAgAIAQEAAgEJAAEBAgADAQIAJQEKACoBEgAGAQIAHAEBAAEBFgADAQIAAgEEABEBAgADARoAAwEEAAMBBQANASsADQEtAAUBMwADATQAAwENAA==","fire":[[50,30]],"ports":[[40,42,0,17,28],[71,40,44,69,1]],"doorInfo":[{"cells":[[39,0,17,28,8],[40,0,17,28,8],[41,0,17,28,8],[42,0,17,28,8],[43,0,17,28,8],[44,0,17,28,8]],"branch":""},{"cells":[[39,44,69,1,2],[40,44,69,1,2],[41,44,69,1,2]],"branch":""}],"falls":[],"tone":[50,50,0,0],"portRules":{"40/42/0":["low","建筑消失后露出的北口"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[39,15],[40,15],[41,15],[42,15],[43,15],[44,15],[94,15],[95,15],[96,15],[97,15],[98,15],[99,15],[149,15],[150,15],[151,15],[152,15],[153,15],[154,15],[204,15],[205,15],[206,15],[207,15],[208,15],[209,15],[259,15],[260,15],[261,15],[262,15],[263,15],[264,15],[314,15],[315,15],[316,15],[317,15],[318,15],[319,15]],"/wByAAkBCwABAR0ADwEIAAMBDgAHAQIAFgEHAAMBDgAfAQkALwEJAA8BAgAeAQoALQEKAAcBAgAbAQUABQEJABwBAQAEAQgABQEEAAoBBAASAQ4ABQEEAAIBBAAEAQcADwEOAAUBBQABAQQABAEHAAIBAgALAQ0ABgEFAAEBBAAEAQcACgEEAAEBDgAFAQUAAQEEAAQBBAAEAQIABAEHAAEBDgAFAQUAAQEEAAQBFQADAQIAAQEJAAUBBQACAQQAAgEWAAQBAQABAQEAAQECAAoBBQABAQUAAgEWABQBBQABAQUAAgEJAAEBBAAIAQIAEAEHAAgBBgAFAQMAHAEGAAEBBAACAQMAAQECAAcBBAAOAQIACQEGAAEBBAAOAQYACwEBAAwBCwAOAQYAAQECAAgBGAAOAQYACwEFAAEBDAAOAREAAQEDAAIBBQAHAQwABwESAAEBAwACAQIAAQEBAAgBDAAHARcAAQEBAAYBAgADAQwABwESABEBDwAFARQADwEIAAcBAgAcAQEAAgECAAQBCQAEAQIAHAECAAgBAQACAQkAAQECAAMBAgAlAQoAKgESAAYBAgAcAQEAAQEWAAMBAgACAQQAEQECAAMBGgADAQQAAwEFAA0BKwANAS0ABQEzAAMBNAADAQ0A"]},"inlets":[{"points":[[41,6]],"sources":[[40,18,29]]}],"guideSites":[[39,28,"蘑菇机关（开通北侧捷径）","39/71","从茸村东侧篝火 (50, 30) 向西再绕行村子西半区至上方 (39, 28) 调查大蘑菇，正下方 (39, 30~31) 挡路障碍随即清除。"],[45,28,"小红帽","39/153","从村中篝火开始找。"]],"landmarks":[[39,28,"蘑菇机关（开通篝火北侧捷径）"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[96,97],[369,371],[419,424],[473,474],[1133,1135],[1190,1191],[1246,1248],[1523,1524],[1633,1634],[1642,1645],[1694,1697],[1746,1749],[1799,1801],[96,371],[369,424],[419,474],[473,1133],[1135,1190],[1191,1246],[1248,1633],[1585,1695],[1634,1799],[1642,1697],[1694,1749],[1746,1801],[1800,2405]],"seams":[],"caps":[[42,97],[1579,1524],[1700,1645],[2460,2405]],"jumps":[],"fires":[[1700,1645]],"sites":[[1579,1524],[1579,1524],[1585,1585]],"destinations":[[0,42,97],[1,2460,2405]],"arrivals":[[371,371],[2405,2405]],"gates":[1744]},{"lines":[[369,371],[419,424],[473,474],[1133,1135],[1190,1191],[1246,1248],[1523,1524],[1633,1634],[1642,1645],[1694,1697],[1746,1749],[1799,1801],[369,424],[419,474],[473,1133],[1135,1190],[1191,1246],[1248,1633],[1585,1695],[1634,1799],[1642,1697],[1694,1749],[1746,1801],[1800,2405]],"seams":[],"caps":[[1579,1524],[1700,1645],[2460,2405]],"jumps":[],"fires":[[1700,1645]],"sites":[[1579,1524],[1579,1524],[1585,1585]],"destinations":[[1,2460,2405]],"arrivals":[[371,371],[2405,2405]],"gates":[1744]}]},"gateNotes":[[39,31,"茸村北上捷径","初访时此处障碍挡路。从村子西侧绕到上方 (39, 28) 调查蘑菇机关后障碍清除，可由南侧入口与篝火区直接向北前往村中与后庭。",[39,39,28]]]},
"40": {"n":"茸村 · 后庭","w":35,"h":30,"g":"LAABBA8PAQIRAAEEEg8BAg4AAQQTDwECDQABBAQPDQAEDwECCwABBAYPBQABDwUABg8BAgoAAQQEDwEAAQ8MAAYPAQIJAAEEAQ8CAAIPDAACDwEAAQ8BAAIPAQIIAAEEAQ8FAAEPDAABDwIAAQ8BAAIPAQIGAAEEAg8FAAEPCwABDwYAAQ8BAgYAAQQCDwEAAQ8BAAEPAgABDwkAAQ8CAAEPBAACDwECBQABBAEPCAABDwcAAQ8FAAEPAwABDwECBQABBAcAAQ8CAAEPBQABDwcAAQ8CAAEPAQIFAAEEAgABDwcAAg8DAAEPAgABDwIAAQ8GAAECBQABBAEPAwACDwQAAQ8BAAEPAQABDwgAAQ8CAAEPAQABAgUAAQQIAAEPAwABDwIAAQ8MAAECBQABBAIAAQ8BAAEPDAABDwIAAQ8BAAEPAQABDwIAAQ8BAgUAAQQGAAEPAwABDwgAAQ8FAAEPAgABAgYAAQwBAAEPBQABDwUAAQ8DAAEPCQABAgYAAQQEAAEPBQABDwQAAQ8DAAEPAgABDwIAAQ8BAAECBwABDAQAAQ8UAAEKCQABDAEAAQ8DAAEPAQABDwQAAQ8DAAEPAwABDwEAAQ8BAAECCQABBAMAAQ8KAAEPAwABDwQAAQoLAAEMBAABDw4AAQ8BAAEKDQABDAEPBAABDwkAAQ8DAAEKDwABDAIAAQ8JAAEPAwABCgEIEQAECAEMBgABCgQIFwABBAYAAQIbAAEEBgABAhsAAQQGAAECDQA=","v":"lwANARcABQEBAAUBGAAMARIAAgECAAwBAgABAQ8ABQEBAAwBAQACAQEAAQEMAAUBAQALAQEABgELAAEBAQABAQEAAgEBAAkBAQACAQEABAEKAAgBAQAHAQEABQEBAAMBCAAHAQEAAgEBAAUBAQAHAQEAAgEIAAIBAQAHAQIAAwEBAAIBAQACAQEABgEIAAMBAgAEAQEAAQEBAAEBAQAIAQEAAgEBAAEBBwAIAQEAAwEBAAIBAQAMAQcAAgEBAAEBAQAMAQEAAgEBAAEBAQABAQEAAgEIAAYBAQADAQEACAEBAAUBAQACAQgAAQEBAAUBAQAFAQEAAwEBAAkBCAAEAQEABQEBAAQBAQADAQEAAgEBAAIBAQABAQkABAEBABQBCwABAQEAAwEBAAEBAQAEAQEAAwEBAAMBAQABAQEAAQELAAMBAQAKAQEAAwEBAAQBDQAEAQEADgEBAAEBEAAEAQEACQEBAAMBEQACAQEACQEBAAMBGAAGAR0ABgEdAAYBHQAGAQ4A","fire":[],"ports":[[39,18,29,41,6]],"doorInfo":[{"cells":[[15,29,41,6,2],[16,29,41,6,2],[17,29,41,6,2],[18,29,41,6,2],[19,29,41,6,2],[20,29,41,6,2]],"branch":""}],"falls":[],"tone":[25,25,0,0],"inlets":[{"points":[[17,28]],"sources":[[39,42,0]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[997,998]],"seams":[],"caps":[[1033,998]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1033,998]],"arrivals":[[997,997]],"gates":[]}]}},
"41": {"n":"公爵宅 · 前庭","w":31,"h":37,"g":"Yw8KAAMPBQALDwMAAg8HAAIPCQAHDxgABw8UAAIPBAAFDwkAAQoFCAEMCwAEDwcAAQoBCAcAAQgBDAkABA8CAAIPAQoCCAMABQ8DAAIIAQwGAAQPBAARDwQABg8EABEPBgADDwMAFQ8DAAQPAwAGDwEKAQwFDwEKAQwEDwEAAQ8DAAQPAwABDwEAEQ8BAAEPAwAEDwMAAQ8BABEPAQABDwMABA8DAAEPAQARDwEAAQ8EAAIPBAABDwEABA8BCgcIAQwEDwEAAQ8EAAIPBAABDwEABA8BBgcPAQYEDwEAAQ8EAAIPBAABDwEAAQoDCAEEBw8BAgMIAQwGAAIPBAABDwEAEQ8GAAIPBAABDwEABg8FAAYPAQABDwQAAg8EAAEPAQAFDwcABQ8BAAEPBAADDwMAAQ8TAAEPBAAFDwEACQ8DAAsPAgADDxoABQ8FAAIPFQACDwIAAg8GAAIPCAACDwcAAg8cAAMPFwABDwEAAg8BAAMPBAACDwMAAg8IAAIPBwAFDxoABQ8bAAIPFgACDwUAAg8DAAMPAQACDwkAAg8FAAIPAgADDwIABA8LAAIPBwARDwMADg8=","v":"YwAKAQMABQELAAMBAgAHAQIACQEHABgBBwAUAQIABAEFAAkBBwALAQQABwELAAkBBAACARMABgEEAAQBEQAEAQYABAERAAYBAwADARUAAwEEAAMBEwABAQEAAwEEAAMBAQABAREAAQEBAAMBBAADAQEAAQERAAEBAQADAQQAAwEBAAEBEQABAQEABAECAAQBAQABAREAAQEBAAQBAgAEAQEAAQERAAEBAQAEAQIABAEBAAEBEQAGAQIABAEBAAEBEQAGAQIABAEBAAEBBgAFAQYAAQEBAAQBAgAEAQEAAQEFAAcBBQABAQEABAEDAAMBAQATAQEABAEFAAEBCQADAQsAAgEDABoBBQAFAQIAFQECAAIBAgAGAQIACAECAAcBAgAcAQMAFwEBAAEBAgABAQMABAECAAMBAgAIAQIABwEFABoBBQAbAQIAFgECAAUBAgADAQMAAQECAAkBAgAFAQIAAgEDAAIBBAALAQIABwERAAMBDgA=","fire":[],"ports":[[73,15,36,6,1],[75,15,21,16,68]],"doorInfo":[{"cells":[[14,36,6,1,2],[15,36,6,1,2],[16,36,6,1,2]],"branch":""},{"cells":[[15,21,16,68,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[229,15],[230,15],[231,15],[233,15],[234,15],[235,15],[258,15],[259,15],[260,15],[261,15],[265,15],[267,15],[268,15],[286,15],[287,15],[288,15],[289,15],[290,15],[291,15],[297,15],[298,15],[299,15],[300,15],[301,15],[302,15],[414,15],[422,15],[538,15],[577,15]],"YwAKAQMABQELAAMBAgAHAQIACQEHABgBBwAUAQIABAEFAAkBBwALAQQABwELAAkBBAACARMABgEEAAQBEQAEAQYABAERAAYBAwADARUAAwEEAAMBEwABAQEAAwEEAAMBAQABAREAAQEBAAMBBAADAQEAAQERAAEBAQADAQQAAwEBAAEBEQABAQEABAECAAQBAQABAREAAQEBAAQBAgAEAQEAAQERAAEBAQAEAQIABAEBAAEBEQAGAQIABAEBAAEBEQAGAQIABAEBAAEBBgAFAQYAAQEBAAQBAgAEAQEAAQEFAAcBBQABAQEABAEDAAMBAQATAQEABAEFAAEBCQADAQsAAgEDABoBBQAFAQIAFQECAAIBAgAGAQIACAECAAcBAgAcAQMAFwEBAAEBAgABAQMABAECAAMBAgAIAQIABwEFABoBBQAbAQIAFgECAAUBAgADAQMAAQECAAkBAgAFAQIAAgEDAAIBBAALAQIABwERAAMBDgA="],"1":[[[145,15]],"YwAKAQMABQELAAMBAgAHAQIAAwEBAAUBBwAYAQcAFAECAAQBBQAJAQcACwEEAAcBCwAJAQQAAgETAAYBBAAEAREABAEGAAQBEQAGAQMAAwEVAAMBBAADARMAAQEBAAMBBAADAQEAAQERAAEBAQADAQQAAwEBAAEBEQABAQEAAwEEAAMBAQABAREAAQEBAAQBAgAEAQEAAQERAAEBAQAEAQIABAEBAAEBEQABAQEABAECAAQBAQABAREABgECAAQBAQABAREABgECAAQBAQABAQYABQEGAAEBAQAEAQIABAEBAAEBBQAHAQUAAQEBAAQBAwADAQEAEwEBAAQBBQABAQkAAwELAAIBAwAaAQUABQECABUBAgACAQIABgECAAgBAgAHAQIAHAEDABcBAQABAQIAAQEDAAQBAgADAQIACAECAAcBBQAaAQUAGwECABYBAgAFAQIAAwEDAAEBAgAJAQIABQECAAIBAwACAQQACwECAAcBEQADAQ4A"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[666,1100]],"seams":[],"caps":[[1131,1100]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1131,1100],[1,666,666]],"arrivals":[[666,666],[1100,1100]],"gates":[]}]}},
"42": {"n":"胃袋 · 南瓜据点入口","w":61,"h":50,"g":"EgABBAEAAQIEAAEEFg8CAAsPEgABBAEAAQIEAAEEFg8CAAsPEgABBAEAAQIEAAEEFg8CAAsPEQABBAEPAQABDwECAwABBBYPAgALDw8AAQQDDwEAHA8CAAsPCAABBAoPAQAcDwIACw8IAAEECg8BABwPAgALDwgAAQQIDwgABg8DAA4PAgAVDxoABA8BAAEPCAAVDxoABA8KAAsPIQACDwEABA8JAAwPIQACDwEABA8EAAEPBQArDwEABw8KACsPAQAHDwMAMg8BAAgPCQAWDxYABw8HAAEPAgAWDwIAGw8KABYPAgAfDwQAGA8CABsPCgAWDwIAGw8CAAEPBwAWDwIABA8CAAEPAQAEDwQABg8DAAEPBgABDwQAEw8FAAMPBQADDwMABQ8RABcPAwABDwYAAw8DAAQPBAACDwQAAQ8FAAEPAgAWDwMAAQ8GAAMPCQABDwEAAg8HAAEPBAAUDwsAAQ8BAAMPCwACDwIAAQ8DAAMPAwAWDwsAAw8GAAEPCgAFDwMAFQ8EAAEPBQAFDwcAAQ8HAAcPAwAVDwEAAQ8IAAUPBwABDwUACQ8DABUPCgAHDwsACQ8DAAwPDgABDwEAAQ8CAAcPCgAKDwQACw8TAAUPAQABDwoACg8EABQPCgAHDwoACg8EAAMPAgAQDwkAFw8CAAEPDAAODwkAFw8SAAsPCQAXDwYABQ8HAAoPDwAMDwMAAg8EAAEPAgABDwIAAg8HAAoPEwAEDwIAAQ8NAAEPAgACDwcACA8CAAIPBgABDwQAAQ8BAAEPAgABDwEAAw8FAAEPCgABDwIAAw8GAAcPAwACDwQACw8DAAEPBgABDwIAAg8DAAUPAgAODwUAAg8EAAsPAgABDwQAAQ8FAAMPCQANDwwAAQ8CAAEPAwABDwIAAQ8BAAEPAgABDw8AAQ8DAA4PIQABDw4ADQ8wAA0PDAAJDxkADw8MAAsPFgARDwkADg8UABMPBwAQDxMAFA8GABAPEgAsDxAATQ8=","v":"EwABARwAAgEeAAEBHAACAR4AAQEcAAIBHgABARwAAgEeAAEBHAACAR4AAQEcAAIBHgABARwAAgEcAAgBBgADAQ4AAgEVABoBBAABAQEACAEVABoBBAAKAQsAIQECAAEBBAAJAQwAIQECAAEBBAAEAQEABQErAAEBBwAKASsAAQEHAAMBMgABAQgACQEWABYBBwAHAQEAAgEWAAIBGwAKARYAAgEfAAQBGAACARsACgEWAAIBGwACAQEABwEWAAIBBAACAQEAAQEEAAQBBgADAQEABgEBAAQBEwAFAQMABQEDAAMBBQARARcAAwEBAAYBAwADAQQABAECAAQBAQAFAQEAAgEWAAMBAQAGAQMACQEBAAEBAgAHAQEABAEUAAsBAQABAQMACwECAAIBAQADAQMAAwEWAAsBAwAGAQEACgEFAAMBFQAEAQEABQEFAAcBAQAHAQcAAwEVAAEBAQAIAQUABwEBAAUBCQADARUACgEHAAsBCQADAQwADgEBAAEBAQACAQcACgEKAAQBCwATAQcACgEKAAQBFAAKAQcACgEKAAQBAwACARAACQEXAAIBAQAMAQ4ACQEXABIBCwAJARcABgEFAAcBCgAPAQwAAwECAAQBAQACAQEAAgECAAcBCgATAQQAAgEBAA0BAQACAQIABwEIAAIBAgAGAQEABAEBAAEBAQACAQEAAQEDAAUBAQAKAQEAAgEDAAYBBwADAQIABAELAAMBAQAGAQEAAgECAAMBBQACAQ4ABQECAAQBCwACAQEABAEBAAUBAwAJAQ0ADAEBAAIBAQADAQEAAgEBAAEBAQACAQEADwEBAAMBDgAhAQEADgENADABDQAMAQkAGQEPAAwBCwAWAREACQEOABQBEwAHARAAEwEUAAYBEAASASwAEAFNAA==","fire":[[18,22]],"ports":[[82,0,11,38,14],[82,0,30,38,32],[115,19,0,11,19],[84,49,0,6,28]],"doorInfo":[{"cells":[[0,10,38,14,4],[0,11,38,14,4]],"branch":""},{"cells":[[0,29,38,32,4],[0,30,38,32,4]],"branch":""},{"cells":[[19,0,11,19,8]],"branch":""},{"cells":[[48,0,6,28,8],[49,0,6,28,8]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"guideSites":[[28,20,"胃袋捷径拉杆","42/2","从胃袋篝火 (18, 22) 向南绕行东半区，经「前方，有拉杆。」助言到 (28, 20) 拉下拉杆并选「是」。篝火右下 (21~23, 23) 的桥随之接通，去肠内可省去大半绕路。"]],"landmarks":[[28,20,"胃袋捷径拉杆（连通篝火）"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[109,110],[444,451],[498,505],[512,520],[530,536],[611,620],[896,898],[927,947],[1246,1247],[1297,1299],[1313,1327],[1357,1358],[1373,1374],[1429,1434],[1474,1482],[1595,1596],[1777,1778],[1831,1838],[1997,1998],[2055,2058],[2153,2158],[2176,2177],[2219,2222],[2231,2237],[2289,2292],[2348,2350],[2408,2409],[2468,2469],[2527,2529],[80,446],[109,536],[444,505],[451,512],[498,620],[520,947],[530,896],[611,672],[898,1325],[927,1476],[1246,1429],[1297,1358],[1313,1374],[1327,1998],[1357,1479],[1373,1434],[1474,1596],[1482,2153],[1595,1778],[1770,1831],[1777,1838],[1997,2058],[2055,2177],[2158,2219],[2176,2237],[2222,2527],[2231,2292],[2289,2350],[2348,2409],[2408,2469],[2468,2529]],"seams":[],"caps":[[19,80],[49,110],[671,672],[1248,1247],[1360,1299],[1830,1831]],"jumps":[],"fires":[[1360,1299]],"sites":[[1248,1247],[1248,1247]],"destinations":[[0,671,672],[1,1830,1831],[2,19,80],[3,49,110]],"arrivals":[[80,80],[110,110],[611,611],[1770,1770]],"gates":[]}]},"gateNotes":[[22,23,"胃袋捷径桥","初访时通道断开。从胃袋篝火 (18, 22) 向南绕行东半区至 (28, 20) 拉下拉杆后，此处搭起通道，直接连通西侧篝火与东半区（去肠内可省去大半绕路）。",[42,28,20]]]},
"43": {"n":"贾布加布之巢","w":30,"h":45,"g":"/w/NDwsAEw8LABMPCwATDwsAEw8LABMPCwATDwsAEw8LABcPAwAbDwMAGw8DABsPAwAcDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAODw==","v":"/wDNAAsBEwALARMACwETAAsBEwALARMACwETAAsBEwALARcAAwEbAAMBGwADARsAAwEcAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEOAA==","fire":[],"ports":[[160,15,44,36,1]],"doorInfo":[{"cells":[[15,44,36,1,0]],"branch":""}],"falls":[],"senTerrain":{"0":0},"terrainVariants":{"0":[[[465,15]],"/wDNAAUBAQAFARMACwETAAsBEwALARMACwETAAsBEwALARMACwEXAAMBGwADARsAAwEbAAMBHAABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBDgA="]},"landmarks":[[15,17,"巢穴深处"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[525,1305]],"seams":[],"caps":[[1335,1305]],"jumps":[],"fires":[],"sites":[[525,525]],"destinations":[[0,1335,1305]],"arrivals":[[1305,1305]],"gates":[855]}]},"gateNotes":[[15,28,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"44": {"n":"无名之森 · 镜子入口","w":30,"h":25,"g":"Ew8BAAgPAgATDwEACA8CABwPFAAFDwIAAw8CAAEPBAACDwYAAw8CAAMPBgABDwIAEg8BAAEPBwABDwIAAQ8EAAIPBwABDwwAAQ8CAAEPBwACDxEAAQ8CAAEPBgABDxMAAQ8CAAEPCgACDwsAAg8BAAEPAwABDxgAAQ8BAgQAAQ8WAAEPAQIGAAEPEAADDwEAAQ8BAggAAQ8JAAoPAQIKAAUPAgADDxgAAg8DAAEPGAABDwQAAQ8YAAEPBAABDxgAAQ8EAAEPGAABDwQAAQ8YAAEPBAABDxgAAQ8EAAEPGAABDwQAAQ8YAAEPBAABDxgAAQ8EAAEPDwA=","v":"WgASAQUAAgEGAAQBAgAGAQMAAgEDAAYBFQABAQEABwEEAAQBAgAHAQEADAEEAAcBAgARAQQABgEBABMBBAAKAQIACwECAAEBBQAYAQcAFgEJABABAwABAQsACQEaAAIBHQADARoABAEaAAQBGgAEARoABAEaAAQBGgAEARoABAEaAAQBGgAEARAA","fire":[],"ports":[[161,0,3,70,2],[161,12,24,120,1],[65,24,2,3,100]],"doorInfo":[{"cells":[[0,3,70,2,0]],"branch":""},{"cells":[[10,24,120,1,0],[11,24,120,1,0],[12,24,120,1,0],[13,24,120,1,0]],"branch":""},{"cells":[[24,2,3,100,2]],"branch":""}],"falls":[{"k":"safe","p":[[1,4],[2,4],[3,4],[4,4]],"t":[0,0,2]},{"k":"safe","p":[[7,4],[8,4],[9,4],[10,4],[11,4],[12,4]],"t":[0,0,2]},{"k":"safe","p":[[16,4],[17,4]],"t":[0,0,2]}],"tone":[34,-34,-34,170],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[91,107],[113,114],[141,143],[170,171],[183,184],[187,190],[195,200],[214,217],[220,225],[310,311],[701,702],[113,143],[141,171],[170,200],[184,214],[187,217],[190,310],[195,225],[311,701]],"seams":[],"caps":[[84,114],[90,91],[123,93],[130,100],[137,107],[732,702]],"jumps":[[123,183,"safe",93,183],[130,190,"safe",100,190],[137,197,"safe",107,197]],"fires":[],"sites":[],"destinations":[[0,90,91],[1,732,702],[2,84,114]],"arrivals":[[91,91],[114,114],[701,701]],"gates":[]}]}},
"45": {"n":"汉诺威废站","w":40,"h":50,"g":"/wAlAAMPAQAIDwEACA8BAAIPCQABDwEACA8BAAgPAQAIDwQAAg8IABsPDQAJDwEAEQ8CAAEPAgABDwcACQ8BABEPBgADCAEMCwABAgEAAQQTAAEKAggDAAEECw8BAgEAAQQTDwECBQABBAsAAQIBAAEEBwAMDwECBQABBA4AAg8FAA8PAgABBAEPCAABDwwADw8CAAEEAQ8YAAwPAQABBAIPHAAIDwEAAQQCDxsACA8CAAEEBQ8BCgMIAQwHAAEKBQgCDwEMBAAIDwEAAQQFDwEGBA8HAAoPAwAIDwEAAQQBAAQPAQYEDwcACg8DAAUPAQoCCAEAAQQDAAEKAQgBBAQPBwAKDwMABQ8BAgMAAQQDAAEGBw8FAAoPAwAFDwEKBAABBAMAAQYGDwcACw8BAAUPAQIFAAMIAQwCDwIAAQ8NAAYPAgADDwEKCAABBAEOAg8CAAEPBwAEDwIACw8BAgkAAQwFDwcAAw8DAAgPAQoCCAkAAQQBDhIAAQoHCA0AAggBDA4AAQoBCBgAAQgBDAoAAQoBCBwAAQgBDAcAAQogAAEMAgABDwIAAQohAAEEAgABDwIAAQIhAAEEAgABDwIAAQIhAAEEAgABDwIAAQIhAAEEAgABDwIAAg8BAh8AAQQCAAEPAgANDwECFAABBAUAEA8BAhEAAQQFABYPDAABBAUAFg8MAAEEBwAUDw0AAQwQAAoPDgAECAEMDwAGDxMAAQgBDCgABAgBDCgADghQAA==","v":"/wChAAEBJwABASYAAwElAAMBGgAVARMADgECAAUBEwAIAQEADAETABgBEAAcAQwAGwEVAAcBCQAEARQABwEKAAMBFAAHAQoAAwEUAAcBCgADARUABQEKAAMBFQAHAQsAAQEUAA0BBgACARMABwEEAAIBGwAHAQMAAwEWABIBGAAOARwACgEgAAcBIgACAQEAAgEjAAIBAQACASMAAgEBAAIBIwACAQEAAgEjAAIBAQACASMAAgEBAAIBIwAFASMABQEjAAUBIwAHASIAEAEdAA8BGwATARoADgF4AA==","fire":[[15,27]],"ports":[[161,39,46,1,147],[163,16,10,20,15]],"doorInfo":[{"cells":[[39,45,1,147,0],[39,46,1,147,0]],"branch":""},{"cells":[[16,10,20,15,8]],"branch":"","condition":"出示列车票，或先击败列车长"}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1017,15],[1132,15],[1217,15]],"/wChAAEBJwABASYAAwElAAMBGgAVARMADgECAAUBEwAIAQEADAETABgBEAAcAQwAGwEVAAcBCQAEARQABwEKAAMBFAAHAQoAAwEUAAcBCgADARUABQEKAAMBFQAFAQEAAQELAAEBFAANAQYAAgETAAcBBAACARsAAQEBAAUBAwADARYAEgEYAAkBAQAEARwACgEgAAcBIgACAQEAAgEjAAIBAQACASMAAgEBAAIBIwACAQEAAgEjAAIBAQACASMAAgEBAAIBIwAFASMABQEjAAUBIwAHASIAEAEdAA8BGwATARoADgF4AA=="]},"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[495,496],[1055,1057],[1697,1699],[1739,1749],[1789,1793],[1833,1838],[456,496],[495,1055],[1057,1697],[1699,1739],[1749,1789],[1793,1833],[1838,1878]],"seams":[],"caps":[[416,456],[1095,1055],[1879,1878]],"jumps":[],"fires":[[1095,1055]],"sites":[],"destinations":[[0,1879,1878],[1,416,456]],"arrivals":[[1838,1838]],"gates":[456]},{"lines":[[495,496],[1055,1056],[1256,1257],[1697,1699],[1739,1749],[1789,1793],[1833,1838],[456,496],[495,1055],[1056,1256],[1257,1697],[1699,1739],[1749,1789],[1793,1833],[1838,1878]],"seams":[],"caps":[[416,456],[1095,1055],[1879,1878]],"jumps":[],"fires":[[1095,1055]],"sites":[],"destinations":[[0,1879,1878],[1,416,456]],"arrivals":[[1838,1838]],"gates":[456]}]}},
"46": {"n":"库因兰德 · 入口","w":30,"h":30,"g":"JA8BAA8PAQANDwEADw8BAA0PAQAHDwEABw8BAA0PAQAGDwMABg8BAA0PAQAGDwMABg8BAA0PAQAGDwMABg8BAA0PAQAGDwMABg8BAA0PAQAGDwMABg8BAAcPAwgBDwEIAQwBAAEKAQ8BCAIPAQwDAAEKAg8BCAEPAQwBAAEPAQgBDwQIBAACDwEAAQIEAAEEAwABAgQAAQQBAAECCwABBAEAAQIBAAEPAgABBAMAAQIDAAEPAQQBAAECAg8IAAEPAQQBAAECBAABBAMAAQIBDwMAAQQBAAECCQABDwEAAQ8BAAECAg8BAAEPAQQDAAECBAABBAEAAQILAAEEAQABAgIAAQ8BAAEEAwABAgMAAg8BAAIPCgABBAEAAQIEAAEEAwABAgQAAQQBAAECCgABDwEEAQABAgEPAwABBAMAAQIBDwEAAQ8BAAEEAQABDwEAAQ8JAAEEAQABAgIAAQ8BAAEEAwABAgQAAQQBAAECCQABDwEAAQ8BAAEPAwABDwEEAwABAgEPAwABDwEAAQICDwkAAQQBAAECBAABBAMAAQICAAEPAQABBAEAAQILAAEEAQABAgEAAQ8CAAEEAwABAgQAAQQBAAEPCwABDwEAAQIEAAEEAwABAgEPAQACDwEEAQABAgsAAQQBAAIPAQACDwEEAwABAgEAAQ8CAAEEAQABDwYAAg8BAAEPAQATDwEAAQ8BALcP","v":"aAABARwAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwHgAA==","fire":[],"ports":[[57,14,3,14,88]],"doorInfo":[{"cells":[[14,3,14,88,8]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"inlets":[{"points":[[14,21]],"sources":[[164,22,31]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[134,644]],"seams":[],"caps":[[104,134]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,104,134]],"arrivals":[[134,134],[644,644]],"gates":[]}]}},
"47": {"n":"熏烟之森 · 西端","w":23,"h":50,"g":"CgABBCcPAQABDwEABA8BBA0PCQABBAcAAg8BAAUPBQABDwEAAQQJAAYPBwABBAIAAQ8EAAYPCQABBAcABQ8BAAEPBQABDwIAAQQGAAYPCgABBAUACw8BAgEAAQQEDwMACg8DAAECAQABBAcACg8NAAoPCQABDwMACg8NAAoPDgAJDwEAAQ8SAAIPFAAEDwsAAQ8IAAMPEwAEDwQAAQ8LAAEPAQAFDwEAAQ8KAAwPCgAODwgAEA8CAAEPBAARDwYAFA8DABQPAwAUDwMAFA8DABQPAwAUDwMAAQQTDwECAQABBBQPAQIBAAEEFA8BAgEAAQQUDwECAQABBBQPAQIBAAEEFA8BAgEAAQQUDwECAQABBBQPAQIBAAEEFA8BAgEAAQQUDwECAQABBBQPAQIBAAEEFA8BAgEAAQQUDwECAwATDwECDQAKDwECDAALDwECCwAMDwECCgAuDw==","v":"MgABAQEAAQEEAAEBDQARAQgABQEBAAsBBgAKAQEABAEGABEBBQABAQEABQEBAAkBBgAQAQsAAwEEAAMBCgANAQoADQEKAAkBAQADAQoADQEKAA4BCQABAQEAEgECABQBBAALAQEACAEDABMBBAAEAQEACwEBAAEBBQABAQEACgEMAAoBDgAIARAAAgEBAAQBEQAGARQAAwEUAAMBFAADARQAAwEUAAMBFAAEARMAAwEUAAMBFAADARQAAwEUAAMBFAADARQAAwEUAAMBFAADARQAAwEUAAMBFAADARQABAETAA4BCgANAQsADAEMAAsBLgA=","fire":[],"ports":[[55,6,2,33,10],[126,22,46,1,10]],"doorInfo":[{"cells":[[6,2,33,10,0]],"branch":""},{"cells":[[22,44,1,10,6],[22,45,1,10,6],[22,46,1,10,6],[22,47,1,10,6]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[125,15]],"MgABAQEAAQEEAAEBDQARAQgABQEBAAsBBgAGAQEAAwEBAAQBBgARAQUAAQEBAAUBAQAJAQYAEAELAAMBBAADAQoADQEKAA0BCgAJAQEAAwEKAA0BCgAOAQkAAQEBABIBAgAUAQQACwEBAAgBAwATAQQABAEBAAsBAQABAQUAAQEBAAoBDAAKAQ4ACAEQAAIBAQAEAREABgEUAAMBFAADARQAAwEUAAMBFAADARQABAETAAMBFAADARQAAwEUAAMBFAADARQAAwEUAAMBFAADARQAAwEUAAMBFAADARQAAwEUAAQBEwAOAQoADQELAAwBDAALAS4A"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[75,76],[260,263],[309,310],[1000,1001],[1024,1033],[76,260],[263,309],[310,1000],[1001,1024],[1033,1079]],"seams":[],"caps":[[52,75],[1080,1079]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,52,75],[1,1080,1079]],"arrivals":[[75,75],[1056,1056]],"gates":[]}]}},
"48": {"n":"阁楼台阶","w":30,"h":180,"g":"Dg8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAdDwEADw8=","v":"DgABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBDwA=","fire":[],"ports":[[101,14,179,21,12],[171,14,0,16,16]],"doorInfo":[{"cells":[[14,179,21,12,0]],"branch":""},{"cells":[[14,0,16,16,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[44,5354]],"seams":[],"caps":[[14,44],[5384,5354]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,5384,5354],[1,14,44]],"arrivals":[[5354,5354]],"gates":[]}]}},
"49": {"n":"少女的噩梦 · 入口","w":30,"h":80,"g":"EA8BACMPAQAQDwEACw8DAAUPAQAVDwMAFA8BAAYPAwAKDwEADg8BAAEPAwAKDwEAEA8DAAkPAQADDwEGCg8BBgIPAwAaDwQACw8TAAoPFAAKDw4ABg8BAAkPDAACDwEAEQ8BAAkPAQAFDwEACw8DABsPAwAGDwEADQ8BAAYPAwAMDwEADg8DABsPAwAbDwMAGw8DABsPAwAbDwMAGg8BAAEPAgAFDwEAFg8CABUPAQAGDwIAHA8DABsPBAAEDwEABA8BABIPBQAGDwIABQ8DAAcPAQACDxMADA8LAAIPBQAIDwEAAg8UAAYPAQACDwMABA8OAAgPAQABDwIABQ8HAA8PAQABDwYAAg8KAAEPAQAJDwEABw8JAAIPAQARDwEAAw8FAAEPAQAUDwEABA8DABsPAwAcDwEAHA8DABsPAwAcDwEAHA8DABsPAwAZDwEAAg8BAAsPAQAQDwMACQ8BABEPAwAODwQACA8EAAsPEQAMDwUAAg8NAAoPDgAGDwEACQ8CAAIPAQABDwYAAg8BAA8PAwAJDwEAEg8BABwPAwAbDwMAHA8BABwPAwAbDwMAHA8BAAMPAQAYDwMACQ8BAAgPAQAIDwMABQ8BABQPAQABDwIABQ8BAAUPAQAIDwEAAQ8BAAUPAgAPDwEABQ8BAAYPAgAcDwMAAw8BAA0PAgAIDw4ABg8DAAQPAQACDw8ABQ8DAAcPAgACDwQAAQ8HAAMPAgAJDwIAAg8EAAEPBAABDwkABw8XAAMPAQACDwEAAg8VAAgPAQABDwQAAQ8JAAEPAwALDwEAAQ8GAAEPBwAFDwEABQ8BAAMPAQAHDwEAAQ8BAAgPAQARDwEAAg8DABUPAQADDwEABQ8BAAQPAQAKDwEADg8BABYPAQANDw==","v":"NAABARwAAwEbAAMBGwADARsAAwEbAAMBGwADARoABAELABMBCgAUAQoADgEQAAwBFAABARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARwAAgEcAAIBHAACARwAAwEbAAQBCQABARIABQEGAAIBBQADAQoAEwEMAAsBAgAFAQsAFAEJAAMBBAAOAQoAAgEFAAcBEQAGAQIACgETAAkBGAAFARsAAwEbAAMBHAABARwAAwEbAAMBHAABARwAAwEbAAMBHAABARwAAwEbAAMBDgAEAQgABAELABEBDAAFAQIADQEKAA4BEAACAQIAAQEBAAYBEgADARwAAQEcAAMBGwADARwAAQEcAAMBGwADARwAAQEcAAMBGwADARwAAgEcAAIBHAACARwAAwEDAAEBDQACAQgADgEGAAMBBwAPAQUAAwEHAAIBAgAEAQEABwEDAAIBCQACAQIABAEBAAQBAQAJAQcAFwEJABUBCgAEAQEACQEBAAMBDQAGAQEABwEXAAEBAQABAR0AAwFjAA==","fire":[],"ports":[[178,22,2,22,35]],"doorInfo":[{"cells":[[21,2,22,35,8],[22,2,22,35,8],[23,2,22,35,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[82,112]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,82,112]],"arrivals":[[112,112]],"gates":[]}]}},
"50": {"n":"人偶死路走廊","w":25,"h":55,"g":"VQ8BCgMIAQwUDwEGAw8BBhQPAQYDDwEGFA8BBgMPAQYUDwEGAw8BBhQPAQYBAAEPAQABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGCg8=","v":"0wABAQEAAQEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBCwA=","fire":[],"ports":[[176,12,26,12,26],[67,12,54,126,17]],"doorInfo":[{"cells":[[11,26,12,26,0],[12,26,12,26,0],[13,26,12,26,0]],"branch":"","label":"中段 → 人偶走廊深处","hint":"先沿走廊向北走到触发点，再折回中段。","mechanism":"dollPass","closedAfter":"dollLoot"},{"cells":[[11,54,126,17,0],[12,54,126,17,0],[13,54,126,17,0]],"branch":"","label":"南口 → 双床小间"}],"falls":[],"tone":[-34,-34,-34,0],"rooms":[{"key":"deadHall","name":"二楼支路 · 人偶死路走廊","rects":[[0,0,25,55]]}],"controls":[[12,15,"dollPass"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[687,1337]],"seams":[],"caps":[[662,687],[1362,1337]],"jumps":[],"fires":[],"sites":[[387,387]],"destinations":[[0,662,687],[1,1362,1337]],"arrivals":[[662,687],[1337,1337]],"gates":[]}]}},
"51": {"n":"兔子洞 · 门厅","w":60,"h":80,"g":"DgABBAcPAQIzAAEEBw8BAjMAAQQDDwEAAw8BAjMAAQQBAAIPAQADDwECMwABBAUPAQABDwECMwABBAcPAQIzAAEEAg8BAAQPAQIzAAEEAg8BAAQPAQIzAAEEBA8BAAIPAQIzAAEEAQ8BAAQPAQABAjMAAQQHDwECMwABBAMPAQADDwECMwABBAEAAg8BAAEPAQABDwECMwABBAcPAQIzAAEEAQ8BAAUPAQIzAAEEAQ8BAAQPAQABAjMAAQQDDwEAAw8BAjMAAQQBDwUAAQ8BAjMAAQQBDwUAAQ8BAjMAAQQBDwUAAQ8BAjQAAggBDAEAAQoCCDcAAQQBAAECOQABBAEAAQIzAAEEBg8BAAUPAQIuAAEEBg8BAAUPAQIuAAEECwABDwECLgABBAEPCgABDwECLgABBAECCgABBAECLgABBAEPCgABDwECCwABBAMPAQIeAAEEDAABAgsAAQQBDwEAAQ8BAhcAAQQHDwEAAQoCCAEMAgABCgIIAQwBAAECCwABBAMAAQIXAAEEAQ8HAAQPAgAEDwEAAQILAAEEAwABAhgABggBDAEABA8CAAQPAQABAgsAAQQDAAECHgABBAEABA8CAAQPAQANDwMAAQIeAAEEHAABAh4AAQQMAAEKDwgfAAEEDAABAi4AAQQMAAECLwAFCAEMAQABCgQINQABBAEAAQI5AAEEAQABAjkAAQQBAAECNQABBAQPAQAEDwECMQABBAQPAQAEDwECMQABBAQPAQAEDwECMQABBAkAAQIxAAEECQABAjEAAQQJAAECMQABBAEPBwABDwECMgACCAEMAwABCgIINQABBAMAAQI3AAEEAwABAjgAAQwBAAEKOQABBAEAAQI5AAEEAQABAjkAAQQBAAECOQABBAEAJg8BAhMAAQQBACYPAQITAAEEAQAEDwEABA8CAAEPBQACDwEAEg8BAhMAAQQJAAQPCwAHDwgAAQITAAEEJwABAhMAAQQnAAECFAAiCAEMBAABAjcAAQwBAAEKAQg4AAEEAQABAjoAAQj/AP8A/wBQAA==","v":"/wB6AAEBOwABAfAAAQE7AAEBdQABATsAAQE9AAEBOQAFATcABQE3AAUBOQABATsAAQE7AAEBOwABATsAAQE1AAsBMgAKATEADAExAAoBMQAMAQ4AAQEhAAEBBAACAQQAAQENAAMBGgAHAQQAAgEEAAEBDQADASAAAQEEAAIBBAABAQ0AAwEgAAEBBAACAQQAAQENAAMBIAAcASAADAEwAAwBMAAMATYAAQE7AAEBOwABATsAAQE7AAEBOwABATsAAQE3AAkBMwAJATMACQE0AAcBNwADATkAAwE5AAMBOgABATsAAQE7AAEBOwABATsAAQE7AAEBOwABAQQAAQEHAAUBAgABAScACQEEAAsBBwAIARUAJwEVACcBOAAEATkAAQE7AAEB/wD/AP8AjAA=","fire":[],"ports":[[53,23,58,23,78],[51,16,14,18,12],[51,18,11,17,7],[51,18,16,16,15],[51,38,58,38,59],[51,38,58,17,7],[1,54,64,25,23],[54,38,29,10,19],[52,17,6,18,39]],"doorInfo":[{"cells":[[23,58,23,78,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"},{"cells":[[16,14,18,12,2]],"branch":"","routeOnly":true},{"cells":[[18,11,17,7,2]],"branch":"","routeOnly":true},{"cells":[[18,16,16,15,2]],"branch":"","routeOnly":true},{"cells":[[38,58,38,59,2]],"branch":"尚未开启捷径，仍在门前"},{"cells":[[38,58,17,7,2]],"branch":"已从北段进入过斩首介绍所"},{"cells":[[54,64,25,23,2]],"branch":""},{"cells":[[38,29,10,19,0]],"branch":""},{"cells":[[17,6,18,39,8]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[2060,15],[2112,15],[2175,15],[2240,15],[2243,15],[3515,15],[3565,15],[3572,15],[3589,15],[3640,15],[3656,15],[3678,15]],"/wB6AAEBOwABAfAAAQE7AAEBdQABATsAAQE9AAEBOQAFATcABQE3AAUBOQABATsAAQE7AAEBOwABATsAAQE1AAsBMgAKATEADAExAAoBMQAMAQ4AAQEhAAEBBAACAQQAAQENAAMBGgAHAQQAAgEEAAEBDQADASAAAQEEAAIBBAABAQ0AAwEgAAEBBAACAQQAAQENAAMBIAAIAQEAEwEhAAsBMAADAQEACAEwAAgBAQACATcAAQE7AAEBOwABATsAAQE7AAEBOwABATsAAQE3AAkBMwAJATMACQE0AAcBNwADATkAAwE5AAMBOgABATsAAQE7AAEBOwABATsAAQE7AAEBOwABAQQAAQEHAAQBAwABAScABwEBAAEBBAABAQEACQEIAAcBFQAWAQEADwEXACYBOAAEATkAAQE7AAEB/wD/AP8AjAA="]},"inlets":[{"points":[[18,12]],"sources":[[51,16,14]],"routeOnly":true},{"points":[[17,7]],"sources":[[51,18,11],[51,38,58]],"routeOnly":true},{"points":[[16,15]],"sources":[[51,18,16]],"routeOnly":true},{"points":[[38,59]],"sources":[[51,38,58]]},{"points":[[18,17]],"sources":[[52,18,40]],"routeOnly":true}],"guideSites":[[29,59,"柴郡猫初遇","51/95","在红门旁触发相遇，往回走，再回来与猫说话。初遇需要 SEN 大于 0。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[1837,1838],[2058,2077],[3558,3560],[3562,3566],[3576,3581],[3620,3622],[3626,3636],[3641,3654],[1038,3558],[1837,2077],[3560,3620],[3562,3622],[3566,3626],[3576,3636],[3581,3641],[3654,3834]],"seams":[],"caps":[[377,437],[678,738],[856,916],[978,1038],[1778,1838],[3503,3563],[3518,3578],[3569,3629],[3894,3834]],"jumps":[],"fires":[],"sites":[[3569,3629]],"destinations":[[0,3503,3563],[1,856,916],[2,678,738],[3,978,1038],[4,3518,3578],[5,3518,3578],[6,3894,3834],[7,1778,1838],[8,377,437]],"arrivals":[[437,437],[738,738],[916,916],[1038,1038],[1838,1838],[3563,3563],[3578,3578],[3834,3834]],"gates":[]},{"lines":[[1837,1838],[2061,2077],[2118,2121],[3558,3560],[3562,3564],[3576,3581],[3620,3622],[3624,3636],[3641,3654],[1038,3558],[1837,2077],[2061,2121],[3560,3620],[3562,3622],[3564,3624],[3576,3636],[3581,3641],[3654,3834]],"seams":[],"caps":[[377,437],[678,738],[856,916],[978,1038],[1778,1838],[3503,3563],[3518,3578],[3569,3629],[3894,3834]],"jumps":[],"fires":[],"sites":[[3569,3629]],"destinations":[[0,3503,3563],[1,856,916],[2,678,738],[3,978,1038],[4,3518,3578],[5,3518,3578],[6,3894,3834],[7,1778,1838],[8,377,437]],"arrivals":[[437,437],[738,738],[916,916],[1038,1038],[1838,1838],[3563,3563],[3578,3578],[3834,3834]],"gates":[]}]}},
"52": {"n":"斩首介绍所","w":42,"h":45,"g":"jgABBAMPAQIlAAEEAw8BAiUAAQQDDwECJQABBAEPAQABDwECJQABBAMAAQIlAAEEAwABAiYAAQwBAAEKJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECFQABBA0PAQANDwECDQABBAgPCwAIDwECDQABBAgPCwAIDwECDQABBAgPCwAIDwECDQABBAEPAQABDwEAAQ8BAAEPDQABDwEAAQ8BAAEPAQABDwECDQABBAEPAQABDwEAAQ8BAAEPDQABDwEAAQ8BAAEPAQABDwECDQABBBsAAQINAAEEGwABAg4ABwgBDAsAAQoHCBYAAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCMAAQQBAAECJwABBAEAAQInAAEEAQABAiUAAQQCDwEAAg8BAiMAAQQCDwEAAg8BAiMAAQQEAAEPAQIjAAEEBQABAiMAAQQFAAECIwABBAEPBAABAiQAAQgBDAEAAQoBCCYAAQQBAAECJwABBAEAAQIoAAEIlQA=","v":"/wAPAAEBKAADAScAAwEoAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASQACwEfAAsBHwALARgAAQEBAAEBAQABAQEADQEBAAEBAQABAQEAAQERAAEBAQABAQEAAQEBAA0BAQABAQEAAQEBAAEBEAAbAQ8AGwEXAAsBHwALAR8ACwEfAAsBJAABASkAAQEpAAEBKQABASkAAQEpAAEBJwAEASYABQElAAUBJgAEAScAAQEpAAEBKQABAb8A","fire":[],"ports":[[51,18,40,18,17],[2,18,6,70,26]],"doorInfo":[{"cells":[[18,40,18,17,2]],"branch":""},{"cells":[[18,6,70,26,8]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[727,15],[734,15],[737,15],[813,15],[821,15],[904,15],[937,15],[948,15],[1064,15],[1072,15],[1108,15],[1113,15],[1147,15],[1157,15]],"/wAPAAEBKAADAScAAwEoAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASUABgEBAAIBIAALAR8AAgEBAAcBGQABAQEAAQEBAAEBAQANAQEAAQEBAAEBAQABAREAAQEBAAEBAQABAQEACgEBAAIBAQABAQEAAQEBAAEBEAAIAQEACgEBAAcBDwAbARcACwEfAAEBAQAHAQEAAQEfAAMBAQAEAQEAAgEgAAkBJQABASkAAQEpAAEBKQABASkAAQEpAAEBJwAEASYABQElAAUBJgAEAScAAQEpAAEBKQABAb8A"]},"inlets":[{"points":[[18,39]],"sources":[[51,17,6]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[731,732],[983,984],[312,732],[731,983],[984,1656]],"seams":[],"caps":[[270,312],[1698,1656]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1698,1656],[1,270,312]],"arrivals":[[312,312],[1656,1656]],"gates":[1194]}]},"gateNotes":[[18,28,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"53": {"n":"兔子洞 · 红门内","w":60,"h":80,"g":"/wD/AP8A/wBSAAEECg8BAjAAAQQKDwECMAABBAEAAQ8IAAECMAABBAoAAQIxAAQIAQwFAAECCwABBAgPAQIGAAEECw8BAg0AAQQFAAECCwABBAIPAQAFDwECBgABBAYPAQAEDwECDQABBAUAAQILAAEEAg8DAAEPAgABAgYAAQQFDwIABA8BAg4ABQgMAAEECAABAgYAAQQLAAECHwABBAYAAg8BAgYAAQQFDwIABA8BAiAACAgHAAEEBQ8CAAQPAQIvAAEECwABAi8AAQQFDwIABA8BAi8AAQQFDwIABA8BAi8AAQQLAAECLwABBAsAAQIwAAQIAQwBAAEKBAg0AAEEAQ8BABkPAQIfAAEEAQ8BABkPAQIfAAEEBwABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEAAQIfAAEEGwABAh8AAQQbAAECDwABBAIPAQINAAQIAQwBAAEKEQgBDAEAAQoQAAEEAg8BAhEAAQQBAAECEQABBAEAAQIQAAEEAg8BAhEAAQQBAAECEAABBAEPAQABDwECDwABBAIPAQIRAAEEAQABAgcAAQQDDwECBAABBAEPAQABDwECDwABBAIPAQIRAAEEAQABAgcAAQQDDwECBAABBAMAAQIPAAEEAg8BAhEAAQQBAAECBwABBAMPAQIEAAEEAwABAg0AAQQGDwECDwABBAEAAQIHAAEEAg8BAAECBAABBAMAAQINAAEEBg8BAg8AAQQBAAECBwABBAMAAQIEAAEEAwABAg0AAQQGDwECDwABBAEAAQIHAAEEAwABAgQAAQQDAAECDQABBAYPAQIPAAEEAQABAgcAAQQDAAECBAABBAMAAQINAAEEBg8BAg8AAQQBAAkPAgAHDwMAAQINAAEEAg8EAAECDwABBA0ABg8DAAECDQABBAYAAQIQAAkIAQwDAAYPAwABAg0AAQQGAAECGQABBAIAAw8BAAMPAwABAg0AAQQGAAECGQABBAMAAg8HAAECDQABBAMAAQoBDAEAAQIZAAEEBwABCgEIAQwCAAECDQABBAMAAQIBBAEAAQIZAAEEAQABDwIAAQ8CAAECAQABBAIAAQINAAEEAwABAgEEAQABAhkAAQQHAAMPAgAIDwECBQABBAMAAQIBBAEAAQIZAAEEBwADDwoABw8CAAEKAQABBAEAAQIZAAEEAQABDwUAAw8CAAEKBQgBDAoAAQIBAAEEAQABAhoABAgBDAcAAQIGAAcIAQwCAAEPAQIBBAEAAQIeAAEEBwABAg0AAQQCAAMPAQABAhoAAQQEDwQAAw8BAg0AAQQBAAQPAQABAhoAAQQEDwQAAg8BAAECDQABBAYAAQIIAAEEBA8BAgwAAQQBDwcAAw8BAgwAAQQBDwYAAQIIAAEEBA8BAgwAAQQJAAIPAQILAAEEAg8DAAEKAggJAAEEAg8BAAEPAQINAAEMAQABCggIDAABBAEPBAABAgsAAQQEAAEPAQIMAAEEAQABAhMAAQQBDwQAAQ8BAgsAAQQBAAEPAgACDwECCwABBAEAAQIRAAEEBA8EAAECCwABBAUAAw8BAgkAAQQBAAECEAABBAMPBAABDwEKDAABBAYABA8BAgcAAQQBAAECDgABBAUPBQABAg0AAQwFAA0PAQASDwgAAQIOAAEIAQwHAAkPAQAQDwoAAQIQAAEMBwACDwoAAg8JAAIPAwACDwIAAQ8CAAECEQABDCkAAQISAAMIAQwBAAQPAQACDwoAAg8MAAEKBAgXAAkIAQwBAAEKFAglAAEEAQABAjkAAQQBAAECOQABBAEAAQIjAA==","v":"/wD/AP8A/wDLAAEBAQAIATIACgE3AAUBNwAFAQ8AAQETAAEBEwAFAQ8AAwEBAAIBDQACASUACAEIAAsBIQAGAQ8AAgE6AAIBNQALATYAAgE6AAIBNQALATEACwE2AAEBOwABATsAAQE6AAcBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABASEAGwEhABsBJgABARMAAQEnAAEBEwABAScAAQETAAEBJwABARMAAQEnAAEBEgADASYAAQESAAMBJgABAQsAAQEGAAMBJgABAQkAAwEGAAMBJgABAQkAAwEGAAMBJgABAQkAAwEGAAMBJgABAQkAAgEHAAMBEQAEAREADQEGAAMBDwAGARsAAwEGAAMBDwAGARsAAgEDAAEBAwADAQ8ABgEbAAMBAgAHAQ8AAwECAAEBGwAHAQMAAgEPAAMBAgABARsAAQEBAAIBAQACAQMAAgEPAAMBAgABARsABwEDAAIBDwADAQIAAQEbAAcBAwAKAQcAAgEDAAEBGwABAQEABQEDAAIBBwAKAQMAAQEgAAcBDwACAQMAAQEgAAcBDwACAQMAAQEgAAQBEgABAQQAAQEgAAQBEgAGAR0ABwESAAYBHAAJAREAAwEPAAEBEAABARcABAENAAQBDwABARYABAEOAAEBAQACAQ8AAQEXAAQBDQAFAQ4AAQEVAAQBDwAGAQ0AAQEVAAUBDwAFAQ0AAQESAAgBEQAHAQkAAQEQAAoBEgAHAQIACgECAAkBAgADAQIAAgEBAAIBEwApARcAAQEEAAEBAgAKAQIADAEmAAEBOwABATsAAQE7AAEBJAA=","fire":[[50,51]],"ports":[[51,23,79,23,59],[55,8,24,13,96],[132,48,23,30,36],[53,15,37,24,21],[53,23,37,51,25],[53,24,20,15,38],[53,51,24,23,38],[67,30,73,30,18]],"doorInfo":[{"cells":[[23,79,23,59,2]],"branch":""},{"cells":[[8,24,13,96,0]],"branch":""},{"cells":[[48,23,30,36,8]],"branch":"","condition":"用兔之键开门"},{"cells":[[15,37,24,21,8]],"branch":""},{"cells":[[23,37,51,25,8]],"branch":""},{"cells":[[24,20,15,38,8]],"branch":""},{"cells":[[51,24,23,38,8]],"branch":""},{"cells":[[30,73,30,18,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"portRules":{"132/48/23":[null,"密室内的门 · 需兔之键"],"53/15/37":["clear","通往隐藏房的胸像"],"53/23/37":["clear","通往兔之国门前的胸像"],"53/24/20":[null,"返回胸像走廊"],"53/51/24":[null,"返回胸像走廊"],"67/30/73":["low","南侧墙上的暗门"]},"guideSites":[[30,23,"法拉克斯","53/68","在长廊调查通往隐藏房的胸像。密室中处理法拉克斯事件取魔书，返回时调查密室内的胸像。"],[53,51,"兔骑士巴纳伊","53/11","在猎颅之兽战前先与他交谈。"],[48,51,"小红帽","53/66","篝火附近，进行度达到 3 后离开。"]],"walkways":{"bands":{"0":0,"1":1,"31":2,"71":2,"100":2},"variants":[{"lines":[[1284,1290],[1488,1490],[1507,1508],[1550,1551],[2227,2232],[2292,2311],[3050,3051],[3108,3109],[3111,3113],[3169,3171],[3391,3392],[3512,3520],[3580,3588],[3626,3631],[3863,3866],[4007,4008],[4185,4187],[4302,4305],[4360,4362],[4409,4417],[4463,4469],[4477,4480],[1290,1410],[1490,1550],[1507,2227],[2232,2292],[2311,3631],[3051,3171],[3108,4008],[3109,3169],[3392,3512],[3520,3580],[3626,3866],[3863,4703],[4007,4187],[4185,4305],[4302,4362],[4360,4480],[4409,4469],[4417,4477]],"seams":[],"caps":[[1224,1284],[1428,1488],[1448,1508],[1491,1551],[3110,3050],[4763,4703]],"jumps":[],"fires":[[3110,3050]],"sites":[[1410,1410],[3113,3113],[3108,3108]],"destinations":[[0,4763,4703],[1,1448,1508],[2,1428,1488],[5,1224,1284],[6,1491,1551],[7,4410,4410]],"arrivals":[[1284,1284],[1488,1488],[1508,1508],[1551,1551],[2295,2295],[2303,2303],[4703,4703]],"gates":[3113]},{"lines":[[1284,1290],[1488,1490],[1507,1508],[1550,1551],[2227,2232],[2292,2311],[3050,3051],[3108,3109],[3111,3113],[3169,3171],[3391,3392],[3512,3520],[3580,3588],[4007,4008],[4185,4187],[4302,4305],[4360,4362],[4463,4480],[1290,1410],[1490,1550],[1507,2227],[2232,2292],[2311,3391],[3051,3171],[3108,4008],[3109,3169],[3392,3512],[3520,3580],[4007,4187],[4185,4305],[4302,4362],[4360,4480],[4463,4703]],"seams":[],"caps":[[1224,1284],[1428,1488],[1448,1508],[1491,1551],[3110,3050],[4763,4703]],"jumps":[],"fires":[[3110,3050]],"sites":[[1410,1410],[3113,3113],[3108,3108]],"destinations":[[0,4763,4703],[1,1448,1508],[2,1428,1488],[5,1224,1284],[6,1491,1551]],"arrivals":[[1284,1284],[1488,1488],[1508,1508],[1551,1551],[2295,2295],[2303,2303],[4703,4703]],"gates":[3113]},{"lines":[[1284,1290],[1488,1490],[1507,1508],[1550,1551],[2227,2232],[2292,2311],[3050,3051],[3108,3109],[3111,3113],[3169,3171],[3391,3392],[3512,3520],[3580,3588],[4007,4008],[4185,4187],[4302,4305],[4360,4362],[4463,4480],[1290,1410],[1490,1550],[1507,2227],[2232,2292],[2311,3391],[3051,3171],[3108,4008],[3109,3169],[3392,3512],[3520,3580],[4007,4187],[4185,4305],[4302,4362],[4360,4480],[4463,4703]],"seams":[],"caps":[[1224,1284],[1428,1488],[1448,1508],[1491,1551],[2235,2295],[2243,2303],[3110,3050],[4763,4703]],"jumps":[],"fires":[[3110,3050]],"sites":[[1410,1410],[3113,3113],[3108,3108]],"destinations":[[0,4763,4703],[1,1448,1508],[2,1428,1488],[3,2235,2295],[4,2243,2303],[5,1224,1284],[6,1491,1551]],"arrivals":[[1284,1284],[1488,1488],[1508,1508],[1551,1551],[2295,2295],[2303,2303],[4703,4703]],"gates":[3113]}]}},
"54": {"n":"大房间","w":20,"h":25,"g":"UwABBA0PAQIFAAEEDQ8BAgUAAQQNDwECBQABBAsAAg8BAgUAAQQNAAECBQABBA0AAQIFAAEEAQ8LAAEPAQIFAAEEAQIFAAEPBQABBAECBQABBAEPCwABDwECBQABBA0AAQIFAAEEDQABAgUAAQQNAAECBQABBA0AAQIFAAEEDQABAgYABQgBDAEAAQoFCAwAAQQBAAECEQABBAEAAQISAAEIRQA=","v":"kAALAQkADQEHAA0BCAALAQgABgEBAAYBCAALAQgADQEHAA0BBwANAQcADQEHAA0BDQABARMAAQETAAEBWQA=","fire":[],"ports":[[51,10,20,38,30],[136,10,11,31,50]],"doorInfo":[{"cells":[[10,20,38,30,0]],"branch":""},{"cells":[[10,11,31,50,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[209,210],[249,250],[209,249],[250,390]],"seams":[],"caps":[[230,210],[410,390]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,410,390],[1,230,210]],"arrivals":[[390,390]],"gates":[]}]}},
"55": {"n":"兔子洞升降机","w":40,"h":100,"g":"AwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBCAPAQIGAAEEIA8BAgYAAQQJDxcAAQIGAAEEDA8UAAECBgABBBMPAQoICAEMAQABCgEIBwABBBMPAQIIAAEEAQABAggAAQQTDwECCQABCAkAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBBMPAQITAAEEEw8BAhMAAQQTDwECEwABBAkPAQAJDwECEwABBAkPAQAJDwECEwABBAkPAQAJDwECEwABBAkPAQAJDwECEwABBAMPDQADDwECEwABBAIPDwACDwECEwABBAEPEgABAhMAAQQTAAECEwABBBMAAQITAAEEEwABAhMAAQQTAAECEwABBBMAAQIUAAgIAQwBAAEKCAgdAAEEAQABAiUAAQQBAAECJQABBAEAAQIlAAEEAQABAiUAAQQBAAECJQABBAEAAQIlAAEEAQABAiUAAQQBAAECJgABCEIA","v":"/wBOABcBFAAUASUAAQEnAAEB/wD/AP8A/wD/AP8A/wD/AP8A/wBFAAEBJwABAScAAQEnAAEBIQANARoADwEYABIBFQATARUAEwEVABMBFQATARUAEwEeAAEBJwABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAScAAQFqAA==","fire":[],"ports":[[53,13,97,8,25],[47,33,11,6,3]],"doorInfo":[{"cells":[[13,97,8,25,0]],"branch":""},{"cells":[[33,11,6,3,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[334,353],[3252,3253],[3372,3373],[353,433],[3133,3253],[3252,3372],[3373,3853]],"seams":[],"caps":[[333,334],[473,433],[3093,3133],[3893,3853]],"jumps":[[3093,333,"lift",3133,334],[333,3093,"lift",334,3133]],"fires":[],"sites":[],"destinations":[[0,3893,3853],[1,473,433]],"arrivals":[[433,433],[3853,3853]],"gates":[]}]}},
"56": {"n":"下水道","w":45,"h":110,"g":"EgABBAgAAQIjAAEECAABAiMAAQQIAAECIwABBAgAAQIbAAEECA8IABEPAQIKAAEECA8IABEPAQIKAAEEAQ8DAAEPDQACDwEAAQ8IAAEPAgABAgoAAQQJAAEPFwABDwoAAQQCAAEPDAABDxAAAg8LAAcIAQwYAAIPEgABBAoPAgACDwMAAw8BAAUPEgABBBQPAQAFDxIAAQQUDwEABQ8SAAEEFA8BAAUPEgABBBQPAQAFDxIAAQQUDwEABQ8SAAEEFA8BAAUPEgABBBQPAQAFDwYAAQQBDwEGAQ8BBgEPAQIFAAEEFA8BAAUPAwABBAsPAQICAAEEAgABDwMAAQ8EAAEPBAABDwcAAg8DAAEECw8BAgIAAQQYAAIPAwABBAsPAQICAAEEAQACDxUAAg8DAAEEAg8HAAIPAQICAAEEGAACDwMAAQQBDwoAAQICAAEEGAACDwMAAQQBDwkAAQ8BAgIAAQQMAAEPCwACDwMAAQQBDwkAAQ8BAgIAAQQTAAMPAQADDwMAAQQBDwoAAQICAAEECwABCg4IAwABBAgPAQADDwECAQABBAsAAQIRAAEECA8BAAMPAQIBAAEEAQABDwkAAQIRAAEECA8BAAYPCwABAhEAAQQBDwoABA8LAAECEQABBAEPAgABDwcABA8LAAECEQABBAIPFwABDwECEgAKCAEMDwABAh0AAwgBDAIAAQ8IAAECIAABBAsAAQIgAAEECwABAiAAAQQLAAECIAABBAkAAQ8BAAECIAABBAsAAQIgAAEECgABDwECIAABBAsAAQIgAAEECwABAhUAAQQKDwEGCwABAgcAAQQBAAECCwABBAsPBgABDwQAAQIHAAEEAQABAgsAAQQBDwkAAQ8LAAECBwABBAEAAQILAAEEAg8UAAECBwABBAEAAQIMAAoIAQwLAAECBwABBAEAAQIWAAEECwABAgcAAQQBAAECFgABBAsAAQIHAAEEAQABAhYAAQQLAAECBwABBAEAAQIWAAEECwABAgcAAQQBAAECFgABBAEAAQ8JAAECBwABBAEAAQIWAAEECgABDwECBwABBAEAAQIWAAEEAQABDwkAAQIHAAEEAQABAgYAAQQBDwECAwABBAEPAQIFAAEEAQ8BBgcAAQ8DAAECBwABBAEAAQIGAAEEAQ8BAgMAAQQBDwECBQABBAEPAQYEAAEPBgABAgcAAQQBAAECBgABBA8PAQYKAAEPAQIHAAEEAQABAgYAAQQPDwEGCwABAgcAAQQBAAECBgABBAUAAQ8FAAEPAwABDwsAAQIHAAEEAQABAgYAAQQPAAEPAQABDwkAAQIHAAEEAQABAgYAAQQBDwgAAQ8RAAkPAQABAgYAAQQPAAEOCwAJDwEAAQIGAAEEBwABDwcAAQYVAAECBwAPCAEECwABCgkIFwABBAMAAQ8HAAECIAABBAsAAQIgAAEECAABDwIAAQIgAAEECwABAiAAAQQHAAEPAwABAiAAAQQLAAECIAABBAsAAQIgAAEECwABAiAAAQQLAAECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIgAAEECw8BAiAAAQQLDwECIAABBAsPAQIWAAEEHw8BAgwAAQQKDwsACg8BAgwAAQQFDw4AAQ8GAAUPAQIMAAEEBQ8HAAEPDQAFDwECDQAJCAEMCAABDwIAAQoJCBcAAQQGAAEPBAABAiAAAQQBAAEPBwABDwEAAQIgAAEECwABAiAAAQQBDwYAAQ8DAAECIAABBAoAAQ8BAiEABAgBDAEAAQoECCYAAQQBAAECKgABBAEAAQIqAAEEAQABAioAAQQBAAECKgABBAEAAQIqAAEEAQABAhMA","v":"EwAIASUACAElAAgBJQAIASUACAElAAgBHgADAQEADQECAAEBAQAIAQEAAgEMAAkBAQAXAQwAAgEBAAwBAQAQARUAGAEfAAIBAgADAQMAAQEsAAEBLAABASwAAQEsAAEBLAABASwAAQEsAAEBLAABARgAAgEBAAMBAQAEAQEABAEBAAcBFQAYARUAAQECABUBCAAHAQYAGAEHAAoBBAAYAQcACQEFAAwBAQALAQcACQEFABMBAwABAQgACgEEABoBDAABAQYAGgEMAAEBBgABAQEAGAEMAAEBBgAaAQUACgEEABoBBQACAQEABwEEABoBBgAXAQEADwEPAB4BEwACAQEAFwETABoBEwAaARMAGgETAAkBAQAQARMAGgETAAoBAQAPARMAGgETABoBEwAaARMABgEBABMBCQAJAQEAGgEKACMBEwAaARMAGgETABoBEwAaARMAGgETAAEBAQAYARMACgEBAA8BEwABAQEAGAETAAcBAQASARMABAEBABUBEwAKAQEADwETABoBAwAFAQEABQEBAAMBAQAaAQMADwEBAAEBAQAYAQQACAEBABEBCQAGAQMADwEBAAsBCQAGAQMABwEBAAcBAQAaARMAGgETAAMBAQAWARMAGgETAAgBAQARARMAGgETAAcBAQASARMAGgETABoBEwAaARMAGgEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BKAAFARMACwEKAAUBDgAOAQEABgEFAAUBDgAHAQEADQEFAAUBEwAIAQEAEQETAAYBAQATARMAAQEBAAcBAQAQARMAGgEUAAYBAQASARMACgEBAA8BGAAVARgAFQEYABUBGAAVARgAFQEYABUBGAAVAQ==","fire":[],"ports":[[5,23,0,45,38],[4,39,52,59,27],[25,24,109,13,14]],"doorInfo":[{"cells":[[19,0,45,38,0],[20,0,45,38,0],[21,0,45,38,0],[22,0,45,38,0],[23,0,45,38,0],[24,0,45,38,0],[25,0,45,38,0],[26,0,45,38,0]],"branch":""},{"cells":[[39,52,59,27,0]],"branch":""},{"cells":[[24,109,13,14,0]],"branch":""}],"falls":[{"k":"ring","p":[[19,9],[20,9],[21,9],[22,9],[23,9],[24,9],[25,9],[26,9],[27,9],[28,9],[29,9],[30,9],[31,9],[32,9],[33,9],[34,9],[35,9],[36,9],[37,9],[38,9]],"t":[0,0,11]},{"k":"ring","p":[[40,9],[41,9],[42,9]],"t":[0,0,11]},{"k":"ring","p":[[19,73],[20,73],[21,73],[22,73],[23,73],[24,73],[25,73],[26,73],[27,73],[28,73],[29,73]],"t":[0,0,21]},{"k":"safe","p":[[5,26],[6,26],[7,26],[8,26],[9,26],[10,26],[11,26]],"t":[0,0,4]},{"k":"safe","p":[[13,26]],"t":[0,0,4]}],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[984,15],[4299,15]],"EwAIASUACAElAAgBJQAIASUACAElAAgBHgADAQEADQECAAEBAQAIAQEAAgEMAAkBAQAXAQwAAgEBAAwBAQAQARUAGAEfAAIBAgADAQMAAQEsAAEBLAABASwAAQEsAAEBLAABASwAAQEsAAEBLAABARgAAgEBAAMBAQAEAQEABAEBAAcBFQAYARUAAQECABEBAQADAQgABwEGABgBBwAKAQQAGAEHAAkBBQAMAQEACwEHAAkBBQATAQMAAQEIAAoBBAAaAQwAAQEGABoBDAABAQYAAQEBABgBDAABAQYAGgEFAAoBBAAaAQUAAgEBAAcBBAAaAQYAFwEBAA8BDwAeARMAAgEBABcBEwAaARMAGgETABoBEwAJAQEAEAETABoBEwAKAQEADwETABoBEwAaARMAGgETAAYBAQATAQkACQEBABoBCgAjARMAGgETABoBEwAaARMAGgETABoBEwABAQEAGAETAAoBAQAPARMAAQEBABgBEwAHAQEAEgETAAQBAQAVARMACgEBAA8BEwAaAQMABQEBAAUBAQADAQEAGgEDAA8BAQABAQEAGAEEAAgBAQARAQkABgEDAA8BAQALAQkABgEDAAcBAQAHAQEAGgETABoBEwADAQEAFgETABoBEwAIAQEAEQETABoBEwAHAQEAEgETABoBEwAaARMAGgETABoBHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPAR4ADwEeAA8BHgAPASgABQETAAsBCgAFAQ4ACgEBAAMBAQAGAQUABQEOAAcBAQANAQUABQETAAgBAQARARMABgEBABMBEwABAQEABwEBABABEwAaARQABgEBABIBEwAKAQEADwEYABUBGAAVARgAFQEYABUBGAAVARgAFQEYABUB"]},"inlets":[{"points":[[39,61]],"sources":[[4,59,27]]},{"points":[[24,19]],"sources":[[131,11,21]]}],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[68,71],[296,298],[343,344],[389,401],[891,896],[919,936],[1133,1138],[1358,1364],[1454,1464],[2859,2874],[71,296],[298,343],[344,389],[399,894],[879,924],[891,936],[896,941],[919,1459],[1137,1362],[1364,1454],[1464,3264],[2424,2874],[4254,4884]],"seams":[],"caps":[[23,68],[434,389],[446,401],[1178,1133],[1183,1138],[2379,2424],[3309,3264],[4929,4884]],"jumps":[[434,929,"ring",389,929],[446,941,"ring",401,941],[3309,4254,"ring",3264,4254],[1178,1358,"safe",1133,1358],[1183,1363,"safe",1138,1363]],"fires":[],"sites":[],"destinations":[[0,23,68],[1,2379,2424],[2,4929,4884]],"arrivals":[[68,68],[879,879],[2784,2784],[4884,4884]],"gates":[]},{"lines":[[68,71],[296,298],[343,344],[389,401],[891,896],[919,936],[1133,1138],[1358,1364],[1454,1464],[2859,2874],[4253,4254],[4343,4344],[71,296],[298,343],[344,389],[399,894],[879,924],[891,936],[896,941],[919,1459],[1137,1362],[1364,1454],[1464,3264],[2424,2874],[4253,4343],[4344,4884]],"seams":[],"caps":[[23,68],[434,389],[446,401],[1178,1133],[1183,1138],[2379,2424],[3309,3264],[4929,4884]],"jumps":[[434,929,"ring",389,929],[446,941,"ring",401,941],[3309,4254,"ring",3264,4254],[1178,1358,"safe",1133,1358],[1183,1363,"safe",1138,1363]],"fires":[],"sites":[],"destinations":[[0,23,68],[1,2379,2424],[2,4929,4884]],"arrivals":[[68,68],[879,879],[2784,2784],[4884,4884]],"gates":[]}]}},
"57": {"n":"库因兰德 · 街区","w":32,"h":90,"g":"4w8aABEPAwAdDwMAHQ8DAB0PAwAdDwMAHQ8DAB0PAwAdDwMAHQ8DAB0PAwAdDwMAHQ8DABIPGgAGDxoABg8aAAYPGgAGDxoABg8aAAYPGgAGDxoABg8aAAYPGgAGDwkAAg8DAAIPCgAGDxoABg8CABUPAQ4CAAYPAgABBhQPAQYCAAYPAgABBhQPAQYCAAYPAgABBggPAgADDwIABQ8BBgIABg8CAAEGAQAHDwIAAw8HAAEPAgAGDwIAAQYBAAcPDAABBgIABg8CAAEGAQAHDwkAAw8BBgIABg8CAAEGAwADDwYAAw8CAAMPAQYCAAYPAgABBgwAAw8FAAEPAgAGDwIAAQYUAAEGAgAGDwIAAQICCAEPAggBDwEIAQwBDwEAAw8CCAIPAgABCgEEAgAGDwIAAQICAAEEAg8BAgEAAQQDDwECAQQCDwECAQQCAAEPAQQCAAYPAwABDwEAAQQCDwECAg8DCAEAAQQCDwECAQQCAAECAQQCAAYPAgABAgIAAQQCAAECBQABDwEEAgABAgEEAgABAgEEAgAGDwIABA8CAAgPAgACDwIAAg8CAAYPAgAEDwMAAQ8BAAIPAQABDwMAAg8CAAIPAgAGDwIABA8CAAgPAgACDwIAAg8CAAYPAgAEDwIACA8CAAIPAgACDwIABg8CAAQPAgAIDwIAAg8CAAIPAgAGDwIABA8DAAEPBAABDwMAAg8CAAIPAgAGDwMAAw8FAAIPBgABDwIAAQ8DAAMPQAADDxoABg8EAAMPAgABDwQAAQ8EAAMPBAAGDxoABg8aAAYPGgAGDwIAAw8CAAIPBgACDwQAAw8CAAYPBwACDwYAAg8JAAYPGgAGDxoACQ8BAAMPCwADDwEAAw8BAAYPGgAGDxoABg8aAAMPDQgBDAIAAQoPCA0AAQQCAAECDwAODwIAHg8CAB4PAgAeDwIAHg8CAB4PAgAHDwEAFg8CAAoPAgAEDwEIAQwMDwIADg8BCgEIAQ8BAAMPBgACDwQAAg8CAAMPAQADDwMAAQ8BAAEEAg8RAAcPAgABAgIAAQQLAAEPAgABDw0AAQICAAEEHAABAgIAAQQDAAMPDQAFDwQAAQICAAEECQABDwYAAQ8CAAUPBAABAgIAAQQCAAMPDwADDwUAAQICAAEEHAABAgIAAQQCAAgPAQABDwIAAQ8BAAoPAgABAgMACwgBDAIAAQoNCAgAAg8DAAIPAQQCAAECAg8EAAIPCQABDwEAAg8CAAIPAwABBAIAAQIDAAIPAwACDwIAAQ8CAA==","v":"4wAaAREAAwEdAAMBHQADAR0AAwEdAAMBHQADAR0AAwEdAAMBHQADAR0AAwEdAAMBHQADARIAGgEGABoBBgAaAQYAGgEGABoBBgAaAQYAGgEGABoBBgAaAQYAGgEGAAkBAgADAQIACgEGABoBBgACARYAAgEGAAMBFQACAQYAAwEVAAIBBgADAQgAAgEDAAIBBgACAQYABAEHAAIBAwAHAQEAAgEGAAQBBwAMAQEAAgEGAAQBBwAJAQQAAgEGAAYBAwAGAQMAAgEEAAIBBgAPAQMABQEBAAIBBgAXAQEAAgEGAAUBBwABAQcAAgECAAIBBgAGAQ4AAgECAAIBBgADAQEAAgEOAAIBAgACAQYACAEIAAIBAgACAQIAAgEGAAIBBAACAQgAAgECAAIBAgACAQYAAgEEAAMBBgADAQIAAgECAAIBBgACAQQAAgEIAAIBAgACAQIAAgEGAAIBBAACAQgAAgECAAIBAgACAQYAAgEEAAIBCAACAQIAAgECAAIBBgACAQQAAwEBAAQBAQADAQIAAgECAAIBBgADAQMABQECAAYBAQACAQEAAwEDAEABAwAaAQYABAEDAAIBAQAEAQEABAEDAAQBBgAaAQYAGgEGABoBBgACAQMAAgECAAYBAgAEAQMAAgEGAAcBAgAGAQIACQEGABoBBgAaAQkAAQEDAAsBAwABAQMAAQEGABoBBgAaAQYAGgERAAIBHgACAR4AAgEeAAIBHgACAR4AAgEeAAIBHgACAR4AAgEeAAIBDgACAQUABgECAAQBAgACAQcAAwEFABEBBwAEAQIACwEBAAIBAQAPAQIAHgECAAMBAwANAQUABgECAAkBAQAGAQEAAgEFAAYBAgACAQMADwEDAAcBAgAeAQIAAgEIAAEBAQACAQEAAQEKAAQBDgASAQ4AAwECAAQBAgAHAQ4ABgECAAMBAgACAQEAAgE=","fire":[[8,82]],"ports":[[177,14,34,12,78],[46,15,89,14,4],[165,15,7,19,33],[169,4,78,8,11],[260,31,54,1,8],[275,0,54,38,8]],"doorInfo":[{"cells":[[14,34,12,78,0]],"branch":"","condition":"约会外，朝上调查暗门"},{"cells":[[14,89,14,4,2],[15,89,14,4,2]],"branch":""},{"cells":[[15,7,19,33,8]],"branch":""},{"cells":[[4,78,8,11,2]],"branch":"","mechanism":"redMirror"},{"cells":[[31,53,1,8,6],[31,54,1,8,6]],"branch":""},{"cells":[[0,53,38,8,4],[0,54,38,8,4]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[271,15],[302,15],[303,15],[304,15],[716,15],[722,15],[1187,15],[1188,15],[1211,15],[1212,15],[1545,15],[1546,15],[1619,15],[1996,15],[2414,15],[2415,15]],"4wAaAREAAQEBAAEB/wD/AP8AFwABAR8AAQEfAAEBCAACAQMAAgEQAAIBBwACAQMABwELAAIBBwAMAQkABAEHAAkBBAACAQYABgEDAAYBAwACAQQAAgEGAA8BAwAFAQEAAgEGABcBAQACAQYABQEHAAEBBwACAQIAAgEGAAYBDgACAQIAAgEGAAMBAQACAQ4AAgECAAIBBgAGAQoAAgECAAIBAgACAQYAAgEOAAIBAgACAQIAAgEGAAIBDQADAQIAAgECAAIBBgACAQ4AAgECAAIBAgACAQYAAgEEAAIBCAACAQIAAgECAAIBBgACAQQAAgEJAAEBAgACAQIAAgEGAAIBBAADAQEABAEBAAMBAgACAQIAAgEGAAMBAwAFAQIABgEBAAIBAQADAQMAQAEDABoBBgAEAQMAAgEBAAQBAQAEAQMABAEGABoBBgAaAQYAGgEGAAIBAwACAQIABgECAAQBAwACAQYABwECAAYBAgAJAQYACQEBABABBgAaAQkAAQEDAAsBAwABAQMAAQEGABoBBgAaAQYAGgERAAIBHgACAR4AAgEeAAIBHgACAR4AAgEeAAIBPgACAR4AAgEOAAIBBQAGAQIABAECAAIBBwADAQUAEQEHAAQBAgALAQEAAgEBAA8BAgAeAQIAAwEDAA0BBQAGAQIACQEBAAYBAQACAQUABgECAAIBAwAPAQMABwECAB4BAgACAQgAAQEBAAIBAQABAQoABAEOABIBDgADAQIABAECAAcBDgAGAQIAAwECAAIBAQACAQ=="],"1":[[[1805,15],[2586,15],[2608,15]],"4wAaAREAAwEdAAMBHQADAR0AAwEdAAMBHQADAR0AAwEdAAMBHQADAR0AAwEdAAMBHQADARIAGgEGABoBBgAaAQYAGgEGABoBBgAaAQYAGgEGABoBBgAaAQYAGgEGAAkBAgADAQIACgEGABoBBgACARYAAgEGAAMBFQACAQYAAwEVAAIBBgADAQgAAgEDAAIBBgACAQYABAEHAAIBAwAHAQEAAgEGAAQBBwAMAQEAAgEGAAQBBwAJAQQAAgEGAAYBAwAGAQMAAgEEAAIBBgAPAQMABQEBAAIBBgAXAQEAAgEGAAUBBwABAQcAAgECAAIBBgAGAQ4AAgECAAIBBgADAQEAAgEOAAIBAgACAQYACAEIAAIBAgACAQIAAgEGAAIBBAACAQgAAgECAAIBAgACAQYAAgEEAAMBBgADAQIAAgECAAIBBgACAQQAAgEIAAIBAgACAQIAAgEGAAIBBAACAQgAAgECAAIBAgACAQYAAgEEAAIBCAACAQIAAgECAAIBBgACAQQAAwEBAAQBAQADAQIAAgECAAIBBgADAQMABQECAAYBAQACAQEAAwEDAEABAwAaAQYABAEDAAIBAgADAQEABAEDAAQBBgAaAQYAGgEGABoBBgACAQMAAgECAAYBAgAEAQMAAgEGAAcBAgAGAQIACQEGABoBBgAaAQkAAQEDAAsBAwABAQMAAQEGABoBBgAaAQYAGgERAAIBHgACAR4AAgEeAAIBHgACAR4AAgEeAAIBHgACAR4AAgEeAAIBDgACAQUABgECAAQBAgACAQcAAwEFABEBBwAEAQIACwEBAAIBAQAJAQEABQECAA4BAQAPAQIAAwEDAA0BBQAGAQIACQEBAAYBAQACAQUABgECAAIBAwAPAQMABwECAB4BAgACAQgAAQEBAAIBAQABAQoABAEOABIBDgADAQIABAECAAcBDgAGAQIAAwECAAIBAQACAQ=="]},"chess":[[14,75],[15,75],[12,62],[9,48],[10,48],[27,37],[28,37],[3,37],[4,37],[19,50],[18,22],[12,22],[14,9],[15,9],[16,9],[15,8]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[238,239],[644,654],[1134,1135],[1199,1206],[1302,1303],[1729,1758],[2532,2536],[2632,2638],[2830,2831],[238,654],[644,1732],[1135,1199],[1206,1302],[1303,1751],[1697,1729],[1726,1758],[1742,2830],[2536,2632]],"seams":[],"caps":[[1102,1134],[1728,1729],[1759,1758],[2500,2532],[2863,2831]],"jumps":[],"fires":[[2632,2632]],"sites":[],"destinations":[[0,1102,1134],[1,2863,2831],[2,239,239],[3,2500,2532],[4,1759,1758],[5,1728,1729]],"arrivals":[[239,239],[1134,1134],[1697,1697],[1726,1726],[2532,2532],[2830,2830]],"gates":[302,1188,2414,2632]},{"lines":[[238,239],[644,654],[1134,1135],[1199,1206],[1302,1303],[1729,1758],[2532,2536],[2632,2638],[2830,2831],[238,654],[644,1732],[1135,1199],[1206,1302],[1303,1751],[1697,1729],[1726,1758],[1742,2830],[2536,2632]],"seams":[],"caps":[[1102,1134],[1728,1729],[1759,1758],[2500,2532],[2863,2831]],"jumps":[],"fires":[[2632,2632]],"sites":[],"destinations":[[0,1102,1134],[1,2863,2831],[2,239,239],[3,2500,2532],[4,1759,1758],[5,1728,1729]],"arrivals":[[239,239],[1134,1134],[1697,1697],[1726,1726],[2532,2532],[2830,2830]],"gates":[2632]}]}},
"58": {"n":"道奇森桥","w":80,"h":45,"g":"/w//D/8P/w//D/8P/w//DygP/wBBAP8P/w//D/8PtA8=","v":"/wD/AP8A/wD/AP8A/wD/ACgA/wFBAf8A/wD/AP8AtAA=","fire":[],"ports":[[5,79,28,1,56],[33,0,28,68,93]],"doorInfo":[{"cells":[[79,27,1,56,0],[79,28,1,56,0],[79,29,1,56,0]],"branch":""},{"cells":[[0,27,68,93,0],[0,28,68,93,0],[0,29,68,93,0]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[2091,2115],[2161,2171],[2195,2238],[2091,2171],[2115,2195],[2161,2241],[2238,2318]],"seams":[],"caps":[[2240,2241],[2319,2318]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2319,2318],[1,2240,2241]],"arrivals":[[2238,2238],[2241,2241]],"gates":[2169,2196]}]},"gateNotes":[[36,27,"雾门","面朝雾门调查，选择进入，然后继续向前。"],[9,27,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"59": {"n":"卖春小屋","w":30,"h":30,"g":"3g8BCgUIAQwXDwEGBQ8BBhcPAQYFDwEGFw8BBgIPAQACDwEGFw8BBgIPAwABBhcPAQYFAAEGFw8BBgUAAQYXDwECAQgBDAEAAQoBCAEEGQ8BBgEAAQb/D7IP","v":"/wA8AAEBHQADARkABQEZAAUBGwABAR0AAQH/ALMA","fire":[],"ports":[[3,15,15,6,3]],"doorInfo":[{"cells":[[15,15,6,3,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[465,435]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,465,435]],"arrivals":[[435,435]],"gates":[]}]}},
"60": {"n":"妖精之牢","w":25,"h":20,"g":"EQ8BBgECAQABBAEGFA8BBgECAQABBAEGFA8BBgECAQABBAEGBw8BCgUIAQwGDwEGAQIBAAEEAQYHDwEGBQ8BBgYPAQYBAgEAAQQBBgcPAQYFDwEGBg8BBgECAQABBAEGBw8BBgEPAwABDwEGBg8BBgECAQABBAEGBw8BBgUAAQYGDwEGAQIBAAEEAQYHDwEGAQ8DAAEPAQYGDwEGAQIBAAEEAQYHDwEGBQABBgYPAQYBAgEAAQQBBgcPAQYBDwMAAQ8BBgYPAQYBAgEAAQQBBgcPAQYFAAECBggBBAECAQABBAEGBw8BBgIPAQAKDwMAAQYHDwEGBQAIDwMAAQYHDwEGEAABBgcPAQYFAAEKCggBBAcPAQIFCAEEWQ8=","v":"EgADARYAAwEWAAMBFgADARYAAwEWAAMBCgADAQkAAwEJAAUBCAADAQoAAwEJAAMBCQAFAQgAAwEKAAMBCQADAQkABQEIAAMBCwABAQoAAwEJAAUBCAADAQkAEAEJAAUBcwA=","fire":[],"ports":[[170,19,0,35,16]],"doorInfo":[{"cells":[[18,0,35,16,0],[19,0,35,16,0],[20,0,35,16,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"guideSites":[[7,5,"玛丽·安（莉耶芙）","60/3","从赤之房间南口回里侧，改走最右侧已打开的门。过区域 Boss 后进监牢，在栅门前触发对话，再调查打开栅门。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[43,44],[332,334],[359,368],[43,368],[157,332],[334,359]],"seams":[],"caps":[[19,44],[132,157]],"jumps":[],"fires":[],"sites":[[132,157]],"destinations":[[0,19,44]],"arrivals":[[44,44]],"gates":[307]}]}},
"61": {"n":"圣堂地下室","w":45,"h":60,"g":"mAABBAgPAQIjAAEECA8BAiMAAQQIDwECIwABBAEPBgABDwECIwABBAgAAQIjAAEECAABAiMAAQQDDwIAAw8BAiMAAQQIAAECIwABBAgAAQIjAAEECAABAiMAAQQDDwIAAw8BAiQAAggBDAIAAQoCCCcAAQQCAAECKQABBAIAAQIdAAEEDA8CAAwPAQIPAAEEDg8CAA4PAQINAAEEAg8CAAEPAwADDwIAAQ8CAAEPCQABDwEAAg8BAg0AAQQBDwYABA8CAAEPAgABDwwACA8BAgYAAQQIAAEPAQoBCAEMBgABCgEIAQwJAAcPAQIGAAEEBAABCgQIAgABBAYAAQICAAQIAQwGAAUPAQIGAAEEAwABDwECBgABBAYAAQIGAAEEBgAFDwECBgABBAIAAQ8BAAECBgABBAYAAQIGAAEEBAABDgEABQ8BAgYAAQQEAAgPAQABDwIAAQ8BAAgPBAABAgYIBAABBAMPBAAKDwQACA8EAAECCQABBAQPBQABDwIAAw8BAAEPAwABDwIAAQ8BAAIPBQACDwECCQABBAEPDQACDwcAAQ8IAAIPAQIJAAEEAQ8BAAEKAQwDDxsAAQIKAAIIAQABBAIPCAABDwcAAQ8IAAMPAQINAAEEBwABDwsAAQ8EAAEPAwACDwECDQABBAUAAQ8FAAEPBgAEDwEAAQ8FAAEPAQINAAEEBAABCgYIAQwBDwMAAg8BCgYIAQwEAAECDQABBAQPAQIGAAEEAQ8EAAEPAQIGAAEECA8BAgkAAQQEDwECBgABBAYAAQIGAAEECA8BAgkAAQQBDwMAAQIDAAEEBA8DAAEPAQADDwECAwABBAcAAQ8BAgkAAQQDAAkPBgAJDwYAAQ8BAgkAAQQEAAYPCQABDwEABQ8EAAEKAwgKAAEEFAABDwkAAQIOAAEIAQwLAAEPAgABDwcAAQ8DAAEKAQgRAAsIAQwCAAEKCwgeAAEEAgABAhoAAQQBAAECDAABBAIAAQIaAAEEAQABAgwAAQQCAAECGgABBAEAAQIMAAEEAgABAhoAAQQBAAECDAABBAIAAQIXAAEEAQ8BAgEEAQABBg0PAgAPDwECCAABBAMPAQAODwIADw8BAgcAAQQBDwEAAg8BAAEPAwABDw8AAQ8GAAEPAgABDwECBwABBAEPAQACDxEAAQ8OAAECBwABBAEPDQABDxUAAQIHAAEEBwABDwMAAQoVCAEMAgABAggACwgWAAEEAgABAikAAQQCAAECKgACCLsA","v":"mQEIACUBCAAlAQgAJQEBAAYBAQB/AQMAAgEDAKwBAwACAQMAowEMAAIBDAARAQ4AAgEOAA8BAgACAQEAAwEDAAIBAQACAQEACQEBAAEBAgAPAQEABgEEAAIBAQACAQEADAEIABABBAAGAQMACQEHAAwBCAAGAQgABgEFAAsBCQAGAQgABgEFAAoBAQABAQgABgEIAAYBBQAMAQgAAQEBAAIBAQABAQgAEAEDAAQBCgAEAQgADwEEAAUBAQACAQUAAwEBAAIBAQABAQIABQECAAsBAQANAQIABwEBAAgBAgALAQEAAwEDACoBAgAIAQEABwEBAAgBAwAWAQEACwEBAAQBAQADAQIAFAEBAAUBAQAGAQQAAQEBAAUBAQATAQkAAwEKABMBDQAEAREACwEMAAYBEAALAQEAAwEJAAMBAQABAQgABwEBAA4BCQAGAQkABgEBAA8BBgAJAQcAJwEBACUBAQACAQEABwEBAP8BHwEBAAQBDQACAQ8ACgEDAAEBDgACAQ8ACQEBAAEBAgABAQEAAwEBAA8BAQAGAQEAAgEBAAkBAQABAQIAEQEBABcBAQANAQEAJQEBAP8BXwE=","fire":[],"ports":[[34,6,43,7,9]],"doorInfo":[{"cells":[[6,43,7,9,8]],"branch":""}],"falls":[],"controls":[[22,5,"chapelLever"]],"guideSites":[[22,5,"地下室北端拉杆","61/6","沿中殿西北侧楼梯下楼。走到地下室北端，面对拉杆调查并选「是」。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[291,292],[2219,2226],[2256,2264],[291,2226],[1986,2256],[2219,2264]],"seams":[],"caps":[[247,292],[1941,1986]],"jumps":[],"fires":[],"sites":[[247,292],[247,292]],"destinations":[[0,1941,1986]],"arrivals":[[1986,1986]],"gates":[]}]}},
"62": {"n":"蛇神的祭坛","w":49,"h":32,"g":"cg8BCg8IAQwgDwEGDw8BBiAPAQYPDwEGIA8BBgsAAQ8DAAEGIA8BBg8AAQYgDwEGDwABBiAPAQYFAAUPBQABBiAPAQYBAAEPCwABDwEAAQYgDwEGDwABBiAPAQYPAAEGIA8BBg8AAQYgDwEGDwABBiAPAQYPAAEGIA8BBg8AAQYgDwEGAQABDwsAAQ8BAAEGIA8BBg8AAQYgDwEGDwABBiAPAQYPAAEGIA8BBg8AAQYgDwEGDwABBiAPAQYPAAEGIA8BBg8AAQYgDwEGDwABBiAPAQYPAAEGIA8BAgMIAQwHAAEKAwgBBCQPAQYHAAEGKA8BBgcAAQYoDwECAQwFAAEKAQQpDwEGBQABBioPAQYFAAEGFQ8=","v":"/wAHAAsBAQADASIADwEiAA8BIgAFAQUABQEiAAEBAQALAQEAAQEiAA8BIgAPASIADwEiAA8BIgAPASIADwEiAAEBAQALAQEAAQEiAA8BIgAPASIADwEiAA8BIgAPASIADwEiAA8BIgAPASIADwEmAAcBKgAHASoABwErAAUBLAAFASwABQEWAA==","fire":[],"ports":[[34,24,31,27,28]],"doorInfo":[{"cells":[[22,31,27,28,0],[23,31,27,28,0],[24,31,27,28,0],[25,31,27,28,0],[26,31,27,28,0]],"branch":""}],"falls":[],"senTerrain":{"0":0},"terrainVariants":{"0":[[[264,15],[269,15],[311,15],[312,15],[314,15],[325,15],[421,15],[423,15],[509,15],[518,15],[556,15],[569,15],[605,15],[606,15],[618,15],[813,15],[850,15],[864,15],[901,15],[961,15],[998,15],[1049,15],[1108,15],[1146,15],[1155,15],[1158,15]],"/wAKAAQBAQADAQEAAwEkAAEBAQAKASMADwEiAAUBBQACAQEAAQEjAAEBAQALAQEAAQEiAAIBAQAIAQEAAwEjAAwBAQABASQACwEBAAEBIgAPASIADwEiAA8BIgABAQEACgECAAEBIwANASMAAgEBAAwBIgANAQEAAQEiAAEBAQANASIAAwEBAAsBIgANAQEAAQEiAAIBAQAIAQEAAgEjAA8BIgAPASYABwEqAAcBKgAHASsABQEsAAUBLAAFARYA"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[1543,1494]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1543,1494]],"arrivals":[[1494,1494]],"gates":[]}]}},
"63": {"n":"拷问室 · 主室","w":55,"h":55,"g":"Tw8BChYIAQwZDwEKBQgBBAMPAQYEDwEGAw8BBgkPAQYYDwEKAQQZDwEAAg8BBhgPAQYHDwMAAQ8EAAEPAwABDwkAAQYYDwEGAQ8cAAEGGA8BBgMAAw8PAAEKBwgBBBYPAQoBCAEECgABDgQAAQ4DAAEOAQABBh4PAQYCDwcAAQoCCAEABAgBAAMIAQABCAEEHg8BBgIPBQABCgEIAQQqDwEKAQgBBAYAAQoBBCwPAQYCDwUAAQoBBC0PAQYCDwQAAQoBBAgPAQoJCAEMGw8BBgYAAQYHDwEKAQgBAAEEAg8BBgIPAQYCDwECAwgBDBQPAQoCCAEEBQABCgEEBQ8BCgEIAQQPDwECAQgBDBIPAQYDDwIAAQoCCAEEBQ8BCgEEBQ8CAAEPAgABDwIABg8BAgEMDA8BCgQIAQQDDwIAAQ8BAAEGBg8BBAMPAQABDwkAAw8BAAMPAQIBDAsPAQYDDwEGAQ8FAAIPAQICCAYPDgACDwMAAg8BAgEMCA8BCgEIAQQDDwEGAQ8HAAgPFQACDwECAQwHDwEGBg8IAAcPFgADDwEGBw8BBgIPAwABDwkABA8YAAMPAQYHDwEGLgABBgcPAQYTAAMPAgAODwMABQ8BBgcPAQYNAAEKBAgBDBMPAwAFDwEGBw8BBg0AAQYEDwEGEw8DAAUPAQYHDwEGDQABBgQPAQYDDwIAAQ8VAAEGBw8BBgwAAQoBBAQPAQYCAAEPGAABBgcPAQYKAAEKAQgBBAUPAQYbAAEGBw8BAgEIAQwBAAEKBAgBDAEAAQYHDwEGGwABBgkPAQYBAAEGBA8BBgEAAQYGDwEKAQQGAAEKBwgBDAQAAQoDCAEMAgABCgEEBw8BCgEIAQQBAAECAQgBDAEPAQoBBAEAAQIBCAEMBA8BBgEPBAABCgEIAQQHDwECBAgBBAMPAQICCAEEBw8BCgEEAg8BAAIPAQYBDwEGAQ8BAAIPAQYEDwEGAQ8DAAEKAQQdDwEGAw8BAAIPAQYBDwEGAQ8BAAIPAQYEDwEGAQ8DAAEGHg8BBgEPBQABBgEPAQYEAAEGAw8BCgEEAwABCgEEHg8BBgYAAQYBDwEGAwABDwEGAw8BBgEPAwABDwEGBw8BCgoIAQwLDwEGBgABBgEPAQYBAAEPAgABBgMPAQYBDwMACQ8BBgMPAQYDDwEGAg8BBgsPAQYDAAEKAggBAAEIAQABDAMAAQYDDwEGBQAIDwEGCg8BBgsPAQYDAAYPAQIDCAEEAg8BCgEEBQAEDwQIAQQDAAEPAgAEDwEGCw8BBgMABg8BBgYPAQYBDwUABA8BBgUPCQABAgEMCg8BBggAAQ8BBgYPAQYBDwUACQ8KAAEPAQYKDwECCQgBBAUPAQoBBAoAAQ8HAAEPAQACDwMAAQ8BAgEMGQ8BBgEPGAABDwEAAQ8BBhcPAQoBCAEEAQ8aAAEPAQYXDwEGAg8FAAEKCAgBDA0AAQYXDwEGAg8EAAEKAQQIDwECAQwJAAEPAQABDwEGFw8BBgYAAQYKDwECAQwCAAEPBAABDwIAAQoBBBYPAQoBBAYAAQYLDwECAQwEAAEPAwABCgEEFw8BBgEPBAABCgEIAQQMDwECAQwBAAEPAwABCgEIAQQYDwEGAQ8EAAEGDw8BAgUIAQQaDwEGBQABBjAPAQYFAAEGMA8BBgUAAQYwDwECAQgBDAEAAQoBCAEEMg8BBgEAAQY0DwEGAQABBiMP","v":"0QABASMAAwEBAAQBAQADAQEACQEbABwBGgADAQMADwEiAAoBAQAEAQEAAwEBAAEBIgAHATAABQEwAAYBMQAFATIABAExAAYBMQAFATIAAgEQAAIBAQACAQEAAgEdAAIBDQABAQEACQEDAAEBFgAFAQsADgECAAMBFAAHAQgAFQESAAgBBwAWAQ4AAwEBAAkBBAAYAQwALgEJABMBAwACAQ4AAwEOAA0BGQADAQ4ADQEZAAMBDgANAQkAAgEBABUBCQAMAQcAAgEBABgBCQAKAQkAGwELAAEBBgABAQkAGwELAAEBBgABAQkABgEJAAQBBQACAQwAAQEGAAEBCQAEASIAAQEGAAEBCQADASMAAQEGAAEBCQADASEABQEDAAQBBgADASEABgEDAAMBBwADASEABgEDAAEBAQACAQYAAwEhAAMBBwADAQUABQEgAAMBDwAFAQkAAwEBAAIBEQADAQ8ABQEKAAkBDQAIAQoABQEJAAoBHgAKAQEABwEBAAEBAgADAR4AGAEBAAEBHQAaARwABQEKAA0BGwAEAQwACQEBAAEBGgAGAQ0AAgEBAAQBAQACARoABgEOAAQBAQADARsABAERAAEBAQADAR0ABAEyAAUBMgAFATIABQE0AAEBNgABATYAAQEkAA==","fire":[],"ports":[[37,18,54,12,38],[37,44,3,30,5],[16,19,4,6,17]],"doorInfo":[{"cells":[[18,54,12,38,2]],"branch":""},{"cells":[[44,3,30,5,2]],"branch":""},{"cells":[[19,4,6,17,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"}],"falls":[{"k":"safe","p":[[26,22],[27,22]],"t":[0,0,3],"push":true}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[258,264],[294,313],[348,349],[566,568],[730,731],[1005,1007],[1117,1118],[1173,1197],[1401,1402],[1404,1417],[1457,1459],[1508,1511],[1837,1838],[2001,2002],[2220,2221],[2384,2385],[2493,2494],[258,313],[294,349],[348,568],[566,731],[730,1005],[1007,1117],[1118,1173],[1182,1237],[1197,1417],[1401,1511],[1402,1457],[1404,1459],[1508,1838],[1837,2002],[2001,2221],[2220,2385],[2384,2494],[2493,2933]],"seams":[],"caps":[[209,264],[239,294],[2988,2933]],"jumps":[[1237,1402,"safe",1237,1402]],"fires":[],"sites":[],"destinations":[[0,2988,2933],[1,209,264],[2,239,294]],"arrivals":[[264,264],[294,294],[2933,2933]],"gates":[]}]}},
"64": {"n":"血泪之池 · 森林侧","w":40,"h":30,"g":"CgAKDwQABg8BAAkPCQAMDwQADw8KAAoPBAAGDwEACQ8FAAEPBQAKDwQADw8KAAEPAQAKDwIABg8BAAkPAQABDwUAAQ8HAAYPBAAPDwUAAQ8GAAEPAwAGDwIABg8BAAkPDwAGDwQABA8CAAkPAwABDwwABA8EAAQPAwAJDwIAAQ8DAAEPAwABDwkAAQ8DAAEPBQAKDw4AAQ8CAAIPAQABDwMAAQ8DAAEPAgAJDxQAAQ8DAAEPBgAeDwMAAw8EAAkPGAABDwQAAQ8BAAkPGAABDwYACQ8YAAEPAgABDwMACQ8YAAEPBgAiDwYACQ8QAAEPCAABDwIAAQ8CAAkPCAABDxYACQ8fAAkPAgABDwIAAQ8GAAEPCAABDwMAAQ8FAAkPAwABDxsACQ8PAAEPDAABDwIACQ8IAAEPFgAJDx8ACQ8MAAEPCQABDwgACQ8fAAkPHwAJDx8ACQ8=","v":"FAAEASUABAEjAAQBJQAEASUAAgElAAQBJQACASUABAEjAAQBJQADASUAAwElAAMBJQADARAAGAEQABgBEAAYARAAGAH/AP8AGgA=","fire":[],"ports":[[37,0,15,63,16],[38,22,0,62,39]],"doorInfo":[{"cells":[[0,13,63,16,0],[0,14,63,16,0],[0,15,63,16,0],[0,16,63,16,0]],"branch":""},{"cells":[[21,0,62,39,0],[22,0,62,39,0],[23,0,62,39,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[301,302],[521,541],[62,302],[301,541],[521,601]],"seams":[],"caps":[[22,62],[600,601]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,600,601],[1,22,62]],"arrivals":[[62,62],[561,561]],"gates":[]}]}},
"65": {"n":"血泪之池 · 池底","w":45,"h":110,"g":"AQ8rABUPAwAXDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAAg8rAAIPKwACDysAFQ8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKg8DACoPAwAqDwMAKw8BAAYPEQAVDwEABg8RABUPAQAGDxEAFQ8BAAYPEQABDwwAAg8DAAEPCAABDxEAAQ8MAAIPAwABDwcAAg8RAAEPDAACDwsAAg8RAAEPGgABDxEAAQ8MAAIPBwABDwQAAQ8RAAEPDAACDwEAAQ8FAAEPBAABDxEAAQ8MAAIPAQABDwoAAQ8RABwPEQAcDxEAHA8RAA==","v":"AQArARUAAwEXACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBFQADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKwABASwAAQEsAAEBLAABARgADAECAAMBAQAIARMADAECAAMBAQAHARQADAECAAsBFAAaARMADAECAAcBAQAEARMADAECAAEBAQAFAQEABAETAAwBAgABAQEACgGZAA==","fire":[],"ports":[[44,3,99,24,3],[37,21,0,4,63]],"doorInfo":[{"cells":[[3,99,24,3,2]],"branch":"","condition":"击败拷问具的女王后调查镜子"},{"cells":[[20,0,4,63,0],[21,0,4,63,0],[22,0,4,63,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[4659,15]],"AQArARUAAwEXACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBAgArAQIAKwECACsBFQADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKgADASoAAwEqAAMBKwABASwAAQEsAAEBLAABARgADAECAAMBAQAIARMADAECAAMBAQAHARQADAECAAsBFAAXAQEAAgETAAwBAgAHAQEABAETAAwBAgABAQEABQEBAAQBEwAMAQIAAQEBAAoBmQA="]},"guideSites":[[13,103,"拷问具的女王","65/62","从上层篝火往西找长桥，再向南一路到底。进池底后继续向南，开锁门，在走廊西侧穿雾门。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[4503,4512],[4519,4521],[4605,4609],[4647,4650],[66,4521],[4512,4647],[4519,4609],[4605,4650]],"seams":[],"caps":[[21,66],[4458,4503]],"jumps":[],"fires":[],"sites":[[4648,4648]],"destinations":[[0,4458,4503],[1,21,66]],"arrivals":[[66,66],[4503,4503]],"gates":[4476,4649]}]},"gateNotes":[[21,99,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"],[14,103,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"66": {"n":"精神病栋 · 一楼","w":65,"h":45,"g":"uAABCgQIAQwVAAEKAwgBDCEAAQYEDwEGFQABBgMPAQYhAAEGBA8BBhUAAQYDDwEGIQABBgQPAQYVAAEGAw8BBgIAAQoECAEMGQABBgQAAQYVAAEGAwABAgIIAQQEDwEGGQABBgQAAQYVAAEGAwADDwEGBA8BBhkAAQYEAAEGFQABBgMACA8BBhkAAQYEAAEGFQABBgMABA8EAAEGGQABBgQAAQYVAAEGBAABDwEAAQ8CAAEKAQgBBBkAAQYEAAEGFQABBgkAAQYbAAEGBAABBhUAAQYJAAEGGwABBgQAAQYIAAEKDAgBBAkAAQIbCAEEBAABBggAAQYNDwkAHQ8BAAEPAgABBggAAQYzDwQAAQYIAAEGMw8EAAEGCAABBhkAAQ8dAAEGCAABBjcAAQYIAAEGNwABBggAAQYBDzYAAQYIAAECDAgBDAkAAQoXCAEMAwABCgQIAQQVAAEGCQABBhcAAQIBDAEAAQoBBBoAAQYJAAEGFwABAgEEAQABAgEEGgABBgkAAQYXAAECAQQBAAECAQQaAAEGAgABDwYAAQYXAAECAQQBAAECAQQaAAEGCQABBhcAAQIBBAEAAQIBBBoAAQYJAAEGFwABBgEPAQABDwEGGgABBgkAAQYXAAEGAQ8BAAEPAQYaAAEGCQABBgoAAQoMCAEEAQ8BAAEPAQYaAAEGCQABBgoAAQYNDwMAAQYaAAEGCQABBgoAAQYHDwEABQ8DAAEGGgABBgkAAQYKAAEGDQ8DAAEGGgABBgkAAQYKAAEGDwABDwEGGgABBgkAAQYKAAEGEAABBhoAAQYJAAEGCgABAhAIAQQaAAEGCQABBjYAAQYJAAEGNgABBgkAAQY2AAEGCQABBjYAAQIDCAEMAQABCgMIAQQ6AAEGAQABBj4AAQYBAAEGPgABBgEAAQYqAA==","v":"/wC+AAQBFwADASMABAEXAAMBIwAEARcAAwEjAAQBFwADAQQABAEbAAQBFwAEAQEAAQEBAAIBHQAEARcACQEdAAQBFwAJAR0ABAEXAAkBHQAEARcACQEdAAEBAQACAT0ABAE9AAQBCgAZAQEAHQEKADcBCgA3AQsANgEXAAkBGQADARwACQEaAAEBHQAJARoAAQEdAAkBGgABAR0AAgEBAAYBGgABAR0ACQEaAAEBHQAJARoAAQEdAAkBGgABAR0ACQEaAAEBHQAJARkAAwEcAAkBGQADARwACQEZAAMBHAAJAQwADwEdAAkBDAAQARwACQE4AAkBOAAJATgACQE4AAkBPAABAUAAAQFAAAEBQAABASsA","fire":[[21,20]],"ports":[[12,21,44,21,8],[67,27,10,1,14],[67,40,34,53,23],[67,43,18,11,23],[67,51,18,29,23],[68,57,6,10,9]],"doorInfo":[{"cells":[[21,44,21,8,2]],"branch":"","label":"南口 → 前台"},{"cells":[[27,10,1,14,0]],"branch":"","label":"柜台内通道 → 诊室西侧"},{"cells":[[40,34,53,23,0]],"branch":"","label":"尽头左门 → 蓝椅拉杆房","hint":"从一楼篝火往右到东侧走廊，向下绕到尽头，进左边这扇门。拉杆在房内北墙，蓝椅背后。"},{"cells":[[43,18,11,23,0]],"branch":"","label":"左门 → 柜台后诊室"},{"cells":[[51,18,29,23,0]],"branch":"","label":"右门 → 铁架房"},{"cells":[[57,6,10,9,2]],"branch":"","label":"东北尽头 → 器材走廊","hint":"一楼东北角的通道由蓝椅房拉杆开启。返回时从器材走廊左门出来。","mechanism":"wardLever"}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[798,15]],"/wC+AAQBFwADASMABAEXAAMBIwAEARcAAwEjAAQBFwADAQQABAEbAAQBFwAEAQEAAQEBAAIBHQAEARcAAQEBAAcBHQAEARcACQEdAAQBFwAJAR0ABAEXAAkBHQABAQEAAgE9AAQBPQAEAQoAGQEBAB0BCgA3AQoANwELADYBFwAJARkAAwEcAAkBGgABAR0ACQEaAAEBHQAJARoAAQEdAAIBAQAGARoAAQEdAAkBGgABAR0ACQEaAAEBHQAJARoAAQEdAAkBGgABAR0ACQEZAAMBHAAJARkAAwEcAAkBGQADARwACQEMAA8BHQAJAQwAEAEcAAkBOAAJATgACQE4AAkBOAAJATwAAQFAAAEBQAABAUAAAQErAA=="]},"rooms":[{"key":"floor1","name":"一楼 · 篝火大厅","rects":[[0,0,65,45]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[445,447],[1200,1225],[1256,1265],[1776,1777],[2066,2067],[2250,2261],[445,1225],[1200,1265],[1222,2067],[1257,1777],[1776,2816],[2066,2261]],"seams":[],"caps":[[677,676],[1321,1256],[2881,2816]],"jumps":[],"fires":[[1321,1256]],"sites":[],"destinations":[[0,2881,2816],[1,677,676],[2,2250,2250],[3,1213,1213],[4,1221,1221],[5,447,447]],"arrivals":[[447,447],[676,676],[1213,1213],[1221,1221],[2250,2250],[2816,2816]],"gates":[]},{"lines":[[1200,1222],[1256,1265],[1776,1777],[2066,2067],[2250,2261],[1200,1265],[1222,2067],[1257,1777],[1776,2816],[2066,2261]],"seams":[],"caps":[[677,676],[1321,1256],[2881,2816]],"jumps":[],"fires":[[1321,1256]],"sites":[],"destinations":[[0,2881,2816],[1,677,676],[2,2250,2250],[3,1213,1213],[4,1221,1221]],"arrivals":[[676,676],[1213,1213],[1221,1221],[2250,2250],[2816,2816]],"gates":[]}],"closedBands":{"0":1,"1":1,"31":1,"71":1,"100":1},"requires":"wardLever"}},
"67": {"n":"精神病栋 · 病室","w":225,"h":25,"g":"kgABBgEAAQYyAAEGAQABBgkAAQYBAAEGnQABBgEAAQYuAAEKAwgBBAEAAQIJCAEEAQABAgQIAQyYAAEGAQABBi4AAQYEDwEABQ8BAgEEBA8BAAUPAQaTAAEKBAgBBAEAAQIDCAEMKgABBgQPAQAFDwECAQQEDwEAAw8BAAEPAQY2AAEKCQgBDFIAAQYFDwEABA8BBioAAQYEDwEABQ8BAgEEBA8BAAUPAQY2AAEGCQ8BBlIAAQYFDwEABA8BBioAAQYIAAEPAQABAgEECgABBjYAAQYJDwEGJQABCgwIAQwfAAEGBQ8BAAQPAQYqAAEGAQABDwYAAQ8BAAECAQQEAAEPAgABDwIAAQY2AAEGCQ8BBiUAAQYMDwEGHwABBgoAAQYqAAEGAQABDwYAAQ8BAAECAQQEAAEPAgABDwIAAQY2AAEGBA8BAAQPAQYlAAEGDA8BBh8AAQYFDwEABA8BBioAAQYKAAECAQQKAAEGBwABCg0IAQwgAAEGCQABBiUAAQYMDwEGHwABBgUPAQAEDwEGKgABBgoAAQIBBAIAAQ8BAAEPAwABDwEAAQYGAAEIAQQNDwEGIAABBgkAAQYlAAEGAg8BAAEPBAABDwEAAQ8BAAEGHwABBgoAAQYqAAEGBAABDwUAAQIBBAIAAQ8BAAEPAwABDwEAAQYGAA8PAQYgAAEGCQABBg4AAQoKCAEMCwABBgIPAQABDwQAAQ8BAAEPAQABBh8AAQYKAAEGKgABBgQAAQ8FAAECAQQKAAEGBgAPDwEGCQABCgkIAQwMAAEGCQABBg4AAQYKDwEGCwABBgwAAQYfAAECCggBBAoAAQoGCAEMBAABCgoIAQwIAAECCggCAAoIAQQGAAIPAQADDwIAAQ8CAAQPAQYJAAEGCQ8BBgwAAQYJAAEGDgABBgMPAQAGDwEGCwABBgEPAgABDwIAAQ8BAAEPAgABDwEGCwABCgcIAQwLAAEGCg8BBgoAAQYGDwEGBAABBgoPAQY1AAEGCQABBgkPAQYMAAEGBg8DAAEGDgABBgoPAQYLAAEGAQ8CAAEPAgABDwEAAQ8CAAEPAQYLAAEGBw8BBgsAAQYKDwEGCgABBgYPAQYEAAEGCg8BBiYAAQgBDAUAAQ8HAAEGCQABBgkPAQYMAAEGCAABDwEGDgABBgoAAQYLAAEGAgABDwEAAQ8CAAEPAQABDwIAAQYLAAEGBw8BBgsAAQYKDwEGCgABBgYPAQIECAEECg8BBicAAQYFAAEKAQwGAAEGCQABBgkPAQYMAAEGCAABDwEGDgABBgEPAwABDwIAAQ8BAAEPAQYLAAEGAgABDwEAAQ8CAAEPAQABDwIAAQYLAAEGBw8BBgsAAQYBDwEAAQ8HAAEGCgABBgYACA8IAAEGJwABBgQAAQ8BAgEEAw8BAAIPAQYJAAEGCQABBgwAAQYIAAEPAQYOAAEGAw8BAAEPAgABDwEAAQ8BBgsAAQYMAAEGCwABBgYAAQ8BBgsAAQYKAAEGCgABBgMAAQ8CAAgPCAABBicAAQYFAAECAQQGAAEGCQABBgkAAQYMAAEGCAABDwEGDgABBgEAAw8FAAEPAQYLAAEGAQ8CAAEPBAABDwIAAQ8BBgsAAQYHAAEGCwABBgEAAQ8IAAEGCgABBgYABg8BAAEPBgACDwEGJwABBgMPAgABAgEEBgABBgkAAQYJAAEGDAABBggAAQ8BBg4AAQYBDwIAAg8CAAEPAQABDwEGCwABBgEPAgABDwQAAQ8CAAEPAQYLAAEGAg8BAAQPAQYLAAEGAQABDwQABA8BBgoAAQYWAAEGJwABBgMPAgABAgEEBAABDwEAAQYJAAEGCQABBgwAAQYJAAEGDgABBgEPAwABDwIAAQ8BAAEPAQYLAAEGAQ8DAAEPAgABDwIAAQ8BAAEGCwABBgcAAQYLAAEGBgAEDwEGCgABBgYAAQoECAEMBAACDwQAAQYnAAEGBQABAgEEBgABBgkAAQYJAAEGDAABBgkAAQYOAAEGCgABBgsAAQYBDwMAAQ8CAAEPAgABDwEAAQYLAAEGBwABBgsAAQYKAAEGCgABBgYAAQYEAAEGCgABBicAAQIFCAIAAQgBDAEAAQoCCAEECQABAgIIAQwBAAEKBAgBBAwAAQIDCAEMAQABCgMIAQQOAAECAggBDAEAAQoFCAEECwABAgQIAQwBAAEKBQgBBAsAAQICCAEMAQABCgIIAQQLAAECBQgBDAEAAQoCCAEECgABAgEIAQwBAAEKAggBBAQAAQIFCAEMAQABCgIIAQQwAAEGAQABBg8AAQYBAAEGFQABBgEAAQYVAAEGAQABBhYAAQYBAAEGFAABBgEAAQYUAAEGAQABBg8AAQYBAAEGDQABBgEAAQYzAAEGAQABBg8AAQYBAAEGFQABBgEAAQYVAAEGAQABBhYAAQYBAAEGFAABBgEAAQYUAAEGAQABBg8AAQYBAAEGDQABBgEAAQYpAA==","v":"kwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATAACAEBAAEBAgAKAZoAAQEwAAEBAQAGAQEAAQECAAQBAQACAQEAAgGVAAoBLAABAQEABgEBAAEBAgAEAQEAAgEBAAIBPAABAV0AAQEwAAoBAgAKATgACQFZAAEBMAAKAQIAAgEBAAEBAQADAQEAAQE4AAkBKQABAQEABAEBAAEBAQABASEACgEsAAQBAQAFAQIAAgEBAAEBAQADAQEAAQE4AAkBKQABAQEABAEBAAEBAQABASEACgEsAAQBAQAFAQIACgE4AAkBJwAMAXYAAQEDAAIBAQACASYACQEoAAIBAQACAQEAAQEBAAIBdQAPASgAAwEoAAIBAQACAQEAAQEBAAIBdwAFAQEABwEiAAgBEQAKAQ0AAgEBAAEBAQACAQEAAQEBAAIBdgAFAQIABgEiAAgBEgADAQEAAgEBAAEBDgACAQEAAQEBAAIBAQABAQEAAgEiAAEBAQAHAQwABgEIAAgBKQAEAQYAAQENAAkBDgAIARQAAQEBAAIBAQABAQ4ADAENAAYBDgAKAQwAAwEBAAIBCAAIASkABQECAAYBCwAJAQ4ACAEVAAUBDwACAQEABAEBAAIBDgAHAQ0AAQEBAAgBDAAGAQYAAQEBAAYBLgACAQIABgELAAkBDgAIARIAAgECAAIBAQABAQ8AAgEBAAQBAQACARAAAQERAAEBAQAEARAAFgEsAAIBAgAEAQEAAQELAAkBDgAJAREAAwEBAAIBAQABAQ8AAwEBAAIBAQACAQ8ABwENAAYBEAAGAQYABAECAAQBKQAFAQIABgELAAkBDgAJARAACgEOAAMBAQACAQEAAgEPAAcBDQAKAQwABgEGAAoBMgABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBNQABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBNQABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBKgA=","fire":[],"ports":[[66,0,14,26,10],[66,11,24,43,18],[66,29,24,51,18],[66,53,24,40,34],[67,77,24,77,23],[67,102,10,76,15],[67,147,0,102,10],[67,147,16,102,23],[67,166,24,200,1],[67,182,24,147,1],[67,200,0,212,1],[67,212,0,182,23],[69,76,15,5,18],[69,102,24,32,17],[69,125,24,21,7],[69,181,16,35,5],[68,148,24,40,28],[50,126,17,12,53]],"doorInfo":[{"cells":[[0,14,26,10,0]],"branch":"","label":"西口 → 一楼柜台内"},{"cells":[[11,24,43,18,2]],"branch":"","label":"南口 → 一楼柜台旁"},{"cells":[[29,24,51,18,0]],"branch":"","label":"南口 → 一楼东侧右门"},{"cells":[[53,24,40,34,0]],"branch":"","label":"南口 → 一楼东南走廊"},{"cells":[[77,24,77,23,8]],"branch":"","label":"南口 → 回到本房南端"},{"cells":[[102,10,76,15,2]],"branch":"","label":"北门 → 散床血迹房"},{"cells":[[147,0,102,10,2]],"branch":"","label":"北口 → 南北双门病房"},{"cells":[[147,16,102,23,8]],"branch":"","label":"日记旁北门 → 南北双门病房"},{"cells":[[166,24,200,1,2]],"branch":"","label":"西间南口 → 西侧三床死路"},{"cells":[[182,24,147,1,2]],"branch":"","label":"东间南口 → 并排床窄室"},{"cells":[[200,0,212,1,2]],"branch":"","label":"北口 → 东侧镜子死路"},{"cells":[[212,0,182,23,8]],"branch":"","label":"北口 → 相通双室东间"},{"cells":[[76,15,5,18,2]],"branch":"","label":"北门 → 二楼入口"},{"cells":[[102,24,32,17,2]],"branch":"","label":"南口 → 二楼环廊内侧左门"},{"cells":[[125,24,21,7,2]],"branch":"","label":"南口 → 二楼环廊西北门"},{"cells":[[181,16,35,5,2]],"branch":"","label":"东间北门 → 环廊上排中门"},{"cells":[[148,24,40,28,2]],"branch":"","label":"助言旁南口 → 黑纹长廊（去三楼）","hint":"看到“就是这里！”就向下出门。你会落在黑纹长廊右侧，接着向左走到底。"},{"cells":[[126,17,12,53,8]],"branch":"","label":"北门 → 人偶死路走廊"}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[1339,15]],"kwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATAACAEBAAEBAgAGAQEAAwGaAAEBMAABAQEABgEBAAEBAgAEAQEAAgEBAAIBlQAKASwAAQEBAAYBAQABAQIABAEBAAIBAQACATwAAQFdAAEBMAAKAQIACgE4AAkBWQABATAACgECAAIBAQABAQEAAwEBAAEBOAAJASkAAQEBAAQBAQABAQEAAQEhAAoBLAAEAQEABQECAAIBAQABAQEAAwEBAAEBOAAJASkAAQEBAAQBAQABAQEAAQEhAAoBLAAEAQEABQECAAoBOAAJAScADAF2AAEBAwACAQEAAgEmAAkBKAACAQEAAgEBAAEBAQACAXUADwEoAAMBKAACAQEAAgEBAAEBAQACAXcABQEBAAcBIgAIAREACgENAAIBAQABAQEAAgEBAAEBAQACAXYABQECAAYBIgAIARIAAwEBAAIBAQABAQ4AAgEBAAEBAQACAQEAAQEBAAIBIgABAQEABwEMAAYBCAAIASkABAEGAAEBDQAJAQ4ACAEUAAEBAQACAQEAAQEOAAwBDQAGAQ4ACgEMAAMBAQACAQgACAEpAAUBAgAGAQsACQEOAAgBFQAFAQ8AAgEBAAQBAQACAQ4ABwENAAEBAQAIAQwABgEGAAEBAQAGAS4AAgECAAYBCwAJAQ4ACAESAAIBAgACAQEAAQEPAAIBAQAEAQEAAgEQAAEBEQABAQEABAEQABYBLAACAQIABAEBAAEBCwAJAQ4ACQERAAMBAQACAQEAAQEPAAMBAQACAQEAAgEPAAcBDQAGARAABgEGAAQBAgAEASkABQECAAYBCwAJAQ4ACQEQAAoBDgADAQEAAgEBAAIBDwAHAQ0ACgEMAAYBBgAKATIAAQERAAEBFwABARcAAQEYAAEBFgABARYAAQERAAEBDwABATUAAQERAAEBFwABARcAAQEYAAEBFgABARYAAQERAAEBDwABATUAAQERAAEBFwABARcAAQEYAAEBFgABARYAAQERAAEBDwABASoA"],"1":[[[2301,15],[2531,15],[3974,15],[4100,15],[4329,15],[4505,15],[4665,15]],"kwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATQAAQELAAEBnwABATAACAEBAAEBAgAKAZoAAQEwAAEBAQAGAQEAAQECAAQBAQACAQEAAgGVAAoBLAABAQEABgEBAAEBAgAEAQEAAgEBAAIBPAABAV0AAQEwAAoBAgAKATgACQFZAAEBMAAKAQIAAgEBAAEBAQADAQEAAQE4AAIBAQAGASkAAQEBAAQBAQABAQEAAQEhAAoBLAAEAQEABQECAAIBAQABAQEAAwEBAAEBOAAHAQEAAQEpAAEBAQAEAQEAAQEBAAEBIQAKASwABAEBAAUBAgAKATgACQEnAAwBdgABAQMAAgEBAAIBJgAJASgAAgEBAAIBAQABAQEAAgF1AA8BKAADASgAAgEBAAIBAQABAQEAAgF3AAUBAQAHASIACAERAAoBDQACAQEAAQEBAAIBAQABAQEAAgF2AAUBAgAGASIACAESAAMBAQACAQEAAQEOAAIBAQABAQEAAgEBAAEBAQACASIAAQEBAAcBDAAGAQgACAEpAAQBBgABAQ0ACQEOAAgBFAABAQEAAgEBAAEBDgAMAQ0ABgEOAAcBAQACAQwAAwEBAAIBCAAIASkABQECAAYBCwAJAQ4AAQEBAAYBFQAFAQ8AAgEBAAQBAQACAQ4ABwENAAEBAQAIAQwABgEGAAEBAQAGAS4AAgECAAYBCwAJAQ4ABQEBAAIBEgACAQIAAgEBAAEBDwACAQEABAEBAAIBEAABAREAAQEBAAQBEAAWAS0AAQECAAQBAQABAQsACQEOAAkBEQADAQEAAgEBAAEBDwADAQEAAgEBAAIBDwAHAQ0ABgEQAAEBAQAEAQYABAECAAQBKQAFAQIABgELAAkBDgAJARAACgEOAAMBAQACAQEAAgEPAAcBDQAKAQwABgEGAAoBMgABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBNQABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBNQABAREAAQEXAAEBFwABARgAAQEWAAEBFgABAREAAQEPAAEBKgA="]},"rooms":[{"key":"clinic","name":"一楼 · 柜台后诊室","rects":[[0,7,17,18]]},{"key":"shelves","name":"一楼 · 铁架房（兔子洞暗门落点）","rects":[[23,10,14,15]]},{"key":"lever","name":"一楼 · 蓝椅拉杆房","rects":[[47,3,13,22]]},{"key":"bloodBeds","name":"二楼 · 散床血迹房","rects":[[72,10,14,15]]},{"key":"twoDoors","name":"二楼 · 南北双门病房","rects":[[95,5,16,20]]},{"key":"twoBeds","name":"二楼 · 双床小间","rects":[[120,12,11,13]]},{"key":"rowBeds","name":"二楼 · 并排床窄室","rects":[[140,0,14,12]]},{"key":"diary","name":"日记病房 · “就是这里！”","rects":[[140,12,14,13]]},{"key":"linked","name":"二楼 · 东西相通的双室","rects":[[162,10,26,15]]},{"key":"westDead","name":"二楼 · 西侧三床死路","rects":[[194,0,14,13]]},{"key":"mirrorDead","name":"二楼 · 东侧镜子死路","rects":[[208,0,12,13]]}],"controls":[[53,7,"wardLever"]],"inlets":[{"points":[[148,23]],"sources":[[20,20,42],[69,42,5],[70,14,29]]},{"points":[[30,18]],"sources":[[53,30,73]]},{"points":[[76,15]],"sources":[[67,102,10]]},{"points":[[102,10]],"sources":[[67,147,0]]},{"points":[[102,23]],"sources":[[67,147,16]]},{"points":[[200,1]],"sources":[[67,166,24],[69,35,5]]},{"points":[[147,1]],"sources":[[67,182,24]]},{"points":[[212,1]],"sources":[[67,200,0]]},{"points":[[182,23]],"sources":[[67,212,0],[69,38,17]]},{"points":[[77,23]],"sources":[[69,21,7]]},{"points":[[125,23]],"sources":[[69,28,5]]},{"points":[[166,23]],"sources":[[69,32,17]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[2078,2080],[3151,3162],[3428,3430],[3451,3454],[3778,3782],[3949,3951],[4061,4062],[4079,4080],[4441,4453],[4624,4625],[4802,4804],[4872,4873],[1853,2078],[2080,3430],[2352,5277],[3162,4062],[3428,5228],[3454,4804],[3747,4872],[3778,4453],[3782,5357],[3949,4624],[4061,5186],[4079,5204],[4441,5341],[4625,5300],[4802,5252],[4873,5323]],"seams":[],"caps":[[147,372],[200,425],[212,437],[1628,1853],[3150,3151],[5411,5186],[5429,5204],[5453,5228],[5477,5252],[5502,5277],[5525,5300],[5548,5323],[5566,5341],[5582,5357]],"jumps":[],"fires":[],"sites":[[1628,1853]],"destinations":[[0,3150,3151],[1,5411,5186],[2,5429,5204],[3,5453,5228],[4,5477,5252],[5,2352,2352],[6,147,372],[7,3747,3747],[8,5566,5341],[9,5582,5357],[10,200,425],[11,212,437],[12,3451,3451],[13,5502,5277],[14,5525,5300],[15,3781,3781],[16,5548,5323],[17,3951,3951]],"arrivals":[[372,372],[425,425],[437,437],[2352,2352],[3151,3151],[3451,3451],[3951,3951],[4080,4080],[5186,5186],[5204,5204],[5228,5228],[5252,5252],[5277,5277],[5300,5300],[5323,5323],[5341,5341],[5357,5357]],"gates":[]}]}},
"68": {"n":"精神病栋 · 折返的门","w":50,"h":50,"g":"/wCYACUPDQABDyMAAQ8NAAEPCAABDwgAAQ8IAAEPCAABDw0AAQ8IAAEPCAABDwgAAQ8IAAEPDQABDwEABA8eAAEPDQAlDw0AAw8CAAQPAwAZDw0AAw8CAAQPAwAPDwEACQ8NACUP/wD/AAMAJQ8NAAEPBgABDwcAAQ8MAAEPBgACDw0AAQ8DAAEPAgABDwwAAQ8HAAEPBgACDw0AAQ8DAAEPBwABDwcAAQ8EAAEPBwABDwIAAQ8NAAMPCQABDwwAAQ8HAAEPAgABDw0AJQ8NACUPDQAlDw0AJQ//AP8AxAA=","v":"/wDLACMBDwAIAQEACAEBAAgBAQAIAQ8ACAEBAAgBAQAIAQEACAEPAAEBBAAeAf8A/wD/AAYBAQAHAQEADAEBAAYBEAADAQEAAgEBAAwBAQAHAQEABgEQAAMBAQAHAQEABwEBAAQBAQAHAQEAAgERAAkBAQAMAQEABwEBAAIB/wD/AP8AjgA=","fire":[],"ports":[[69,9,28,10,44],[69,40,9,5,18],[66,10,9,57,6],[70,40,28,14,28],[20,40,28,19,41]],"doorInfo":[{"cells":[[9,28,10,44,2]],"branch":"","label":"左门 → 三楼横廊","hint":"横穿这条地上布满黑纹的长廊，在最左端面朝上调查门，进入三楼。"},{"cells":[[40,9,5,18,2]],"branch":"","label":"右门 → 二楼血迹环廊"},{"cells":[[10,9,57,6,2]],"branch":"","label":"左门 → 一楼东北角"},{"cells":[[40,28,14,28,8]],"branch":"","label":"右门 → 魔女之家的残骸","hint":"去 Boss 请向左走。回头调查这扇右门会进入魔女之家或残骸，具体落点取决于 SEN 和幻影事件。"},{"cells":[[40,28,19,41,8]],"branch":"","label":"右门 → 魔女之家","hint":"去 Boss 请向左走。回头调查这扇右门会进入魔女之家或残骸，具体落点取决于 SEN 和幻影事件。"}],"falls":[],"tone":[-34,-34,-34,0],"portRules":{"70/40/28":["ruins","回头调查同一扇门"],"20/40/28":["house","回头调查同一扇门"]},"senTerrain":{"0":0},"terrainVariants":{"0":[[[711,15]],"/wDLACMBDwAIAQEACAEBAAgBAQAIAQ8ACAEBAAgBAQAIAQEACAEPAAEBBAAeAf8A/wD/AAYBAQAHAQEADAEBAAYBEAADAQEAAgEBAAwBAQAHAQEABgEQAAMBAQAHAQEABwEBAAQBAQAHAQEAAgERAAkBAQAMAQEABwEBAAIB/wD/AP8AjgA="]},"rooms":[{"key":"equipment","name":"一楼至二楼 · 器材走廊","rects":[[5,4,40,12]]},{"key":"blackHall","name":"二楼至三楼 · 黑纹长廊","rects":[[5,23,40,13]]}],"inlets":[{"points":[[40,28]],"sources":[[67,148,24]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":1},"variants":[{"lines":[[460,490],[1409,1413],[1423,1434],[1436,1440],[1465,1473],[1513,1515],[1534,1536],[1413,1513],[1423,1473],[1434,1534],[1436,1536],[1465,1515]],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1409,1409],[1,490,490],[2,460,460],[3,1440,1440]],"arrivals":[[460,460],[490,490],[1409,1409],[1440,1440]],"gates":[]},{"lines":[[460,490],[1409,1413],[1423,1434],[1436,1440],[1465,1473],[1513,1515],[1534,1536],[1413,1513],[1423,1473],[1434,1534],[1436,1536],[1465,1515]],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1409,1409],[1,490,490],[2,460,460],[3,1440,1440],[4,1440,1440]],"arrivals":[[460,460],[490,490],[1409,1409],[1440,1440]],"gates":[]}]}},
"69": {"n":"精神病栋 · 分层走廊","w":50,"h":50,"g":"TAABChEIAQwfAAEGEQ8BBhcAAQoECAEMAgABBhEPAQYXAAEGBA8BBgIAAQYRDwEGDwABCgcIAQQEDwEGAgABBhEAAQYPAAEGDA8BBgIAAQYRAAEGDwABBggPBAABBgIAAQYDAAEKCQgBDAMAAQYPAAEGCA8EAAEGAgABBgMAAQYJAAEGAwABBg8AAQYMAAEGAgABBgMAAQYJAAEGAwABBg8AAQYEAAEKAggBDAQAAQYCAAEGAwABBgkAAQYDAAEGDwABBgQAAQYCAAEGBAABBgIAAQYDAAEGCQABBgMAAQYPAAEGBAABBgIAAQYEAAEGAgABBgMAAQYJAAEGAwABBg8AAQYEAAEGAgABBgQAAQICCAEEAwABAgkIAQQDAAEGCAABCgYIAQQEAAEGAgABBgQABA8DAAsPAwABBggAAQYHDwQAAQYCAAEGBAAEDwMACw8DAAEGCAABBgcPBAABBgIAAQYEAAQPAwALDwMAAQYIAAEGBw8EAAEGAgABBhkAAQYIAAEGCwABBgIAAQYZAAEGCAABBgsAAQYCAAECFQgBDAMAAQYIAAEGCwABBgsAAQYFDwEGBgABBgMAAQYIAAECCwgBAAsIAQQFDwECBggBBAMAAQYUAAEGGA8BBgMAAQYUAAEGDA8FAAcPAQYDAAEGFAABBgwPBQAHDwEGAwABBhQAAQYMDwUABw8BBgMAAQYUAAEGDA8FAAcPAQYDAAEGFAABBgwPBQAHDwEGAwABBhQAAQYMDwUABw8BAgMIAQQIAAEKCwgBBBgABA8BBggAAQYMDxgABA8BBggAAQYMDxgABA8BBggAAQYMDxwAAQYIAAEGKAABBggAAQIYCAEMAwABCgUIAQwFAAEGIQABBgMAAQYFAAEGBQABBiEAAQYDAAEGBQABBgUAAQYhAAEGAwABBgUAAQIFCAEEIQABBgMAAQYFAAEGBQ8BBiEAAQIBDAEAAQoBBAUAAQYFDwEGCwABChUIAgABCAIABQgBBAUPAQYLAAEGIA8FAAEGCwABBiAPBQABBgsAAQYgDwUAAQYLAAEGJQABBgsAAQYlAAEGCwABBiUAAQYLAAECJQgBBGkA","v":"/wAWABEBIQARARkABAEEAAMBCwADARkABAEEAAMBCwADAREADAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAEAQQAAwELAAMBEQAEAQQABAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAEAQQAAwELAAMBEQAEAQQABAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAZAQoACwEEABkBCgALARoAAwEKAAsBGgADAS8AAwEvAAMBIgAFAQgAAwEiAAUBCAADASIABQEIAAMBIgAFAQgAAwEiAAUBCAADASIABQEhABgBGgAYARoAGAEaABwBCgAoASMAAwEHAAUBIwADAQcABQEjAAMBBwAFASMAAwEvAAMBMAABAWwABQEtAAUBLQAFAQ0AJQENACUBDQAlAZwA","fire":[],"ports":[[68,5,18,40,9],[68,10,44,9,28],[67,21,7,77,23],[67,28,5,125,23],[67,32,17,166,23],[67,35,5,200,1],[67,38,17,182,23],[67,42,5,148,23],[69,30,39,30,44],[69,30,44,30,38],[85,30,23,12,117],[12,5,33,7,8],[22,41,40,13,15]],"doorInfo":[{"cells":[[5,18,40,9,2]],"branch":"","label":"西端 → 器材走廊"},{"cells":[[10,44,9,28,2]],"branch":"","label":"左门 → 黑纹长廊"},{"cells":[[21,7,77,23,8]],"branch":"","label":"西北门 → 散床血迹房"},{"cells":[[28,5,125,23,8]],"branch":"","label":"上排左门 → 双床小间"},{"cells":[[32,17,166,23,8]],"branch":"","label":"内侧左门 → 相通双室西间"},{"cells":[[35,5,200,1,2]],"branch":"","label":"上排中门 → 西侧三床死路"},{"cells":[[38,17,182,23,8]],"branch":"","label":"内侧右门 → 相通双室东间"},{"cells":[[42,5,148,23,8]],"branch":"","label":"上排右门 → 日记病房（去三楼）","hint":"二楼上排三门选最右边的一扇。进入日记病房后，向下退回身后的门，可去三楼。"},{"cells":[[30,39,30,44,2]],"branch":"","label":"楼梯南口 → 三楼横廊"},{"cells":[[30,44,30,38,8]],"branch":"","label":"中央木门 → 四楼宽楼梯","hint":"从左侧进入三楼后，沿走廊往右，进中间的木门。跨门后正前方是通往隔离房间的宽楼梯。"},{"cells":[[30,23,12,117,8]],"branch":"","label":"宽楼梯顶 → 隔离房间","hint":"从平台中央沿宽楼梯向上，面朝上进尽头的门。进隔离房间后继续往北，到雾门调查。"},{"cells":[[5,33,7,8,2]],"branch":"","label":"西端 → 打开前台捷径","hint":"从四楼宽楼梯向左到走廊尽头。穿过这扇门会回到前台，并同时打开前台左侧的回程捷径。","activates":"deskShortcut"},{"cells":[[41,40,13,15,8]],"branch":"","condition":"朝上调查暗门，再调查一次","label":"右端暗门 → 双子的房间","hint":"三楼横廊右端有暗门，面朝上调查使它显现，再调查一次进入。"}],"falls":[],"tone":[-34,-34,-34,0],"portRules":{"69/30/39":[null,"原路回病房"],"69/30/44":[null,"从病房向北过门"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1742,15]],"/wAWABEBIQARARkABAEEAAMBCwADARkABAEEAAMBCwADAREADAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAEAQQAAwELAAMBEQAEAQQABAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAEAQQAAwELAAMBEQAEAQQABAEEAAMBCwADAREABAEEAAQBBAADAQsAAwERAAQBBAAZAQoACwEEABkBCgALARoAAwEKAAsBGgADAS8AAwEvAAMBIgAFAQgAAwEiAAUBCAADASIABQEIAAMBIgAFAQgAAwEiAAUBCAADASIABQEhABgBGgAYARoAGAEaABwBCgAoASMAAwEHAAMBAQABASMAAwEHAAUBIwADAQcABQEjAAMBLwADATAAAQFsAAUBLQAFAS0ABQENACUBDQAlAQ0AJQGcAA=="]},"rooms":[{"key":"floor2","name":"二楼 · 血迹环廊（上排三扇门）","rects":[[2,0,44,20],[2,20,14,2],[40,20,5,9]]},{"key":"floor3","name":"三楼 · 横向长廊（中央木门）","rects":[[5,40,40,9],[38,38,7,2]]},{"key":"floor4","name":"四楼 · 宽楼梯与前台捷径","rects":[[15,20,25,9],[2,29,43,9],[27,38,6,2]]}],"controls":[[5,33,"deskShortcut"]],"inlets":[{"points":[[5,18]],"sources":[[67,76,15]]},{"points":[[32,17]],"sources":[[67,102,24]]},{"points":[[21,7]],"sources":[[67,125,24]]},{"points":[[35,5]],"sources":[[67,181,16]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[278,292],[369,372],[461,469],[872,891],[905,911],[1655,1680],[2089,2091],[2210,2239],[278,878],[291,891],[369,469],[372,872],[461,911],[1180,1930],[2089,2239]],"seams":[],"caps":[[1980,1930],[2041,2091]],"jumps":[],"fires":[],"sites":[[1655,1655]],"destinations":[[0,905,905],[1,2210,2210],[2,371,371],[3,278,278],[4,882,882],[5,285,285],[6,888,888],[7,292,292],[8,1980,1930],[9,2230,2230],[10,1180,1180],[11,1655,1655],[12,2041,2091]],"arrivals":[[285,285],[371,371],[882,882],[905,905],[1180,1180],[1655,1655],[1930,1930],[2091,2091],[2210,2210],[2230,2230]],"gates":[]}]}},
"70": {"n":"魔女之家的残骸","w":30,"h":30,"g":"/w+UDwEAAQ8BABsPBAAZDwUAGA8HABcPBwATDwIAAg8KABIPAQABDwgAFA8CAAEPBwAQDwEAAw8IAAcPAQAKDwEAAw8CAAIPBgABDwMACw8CAAMPAQADDwMAAg8EAAMPAgAHDwEABA8CAAIPBAABDwIAAQ8BAAQPAQAGDwIABA8CAAIPBAABDwMABQ8BAAYPAwACDwMAAg8EAAEPAgABDwMAAg8BAAYPAQABDwQAAQ8BAAIPDQABDwEABQ8TAAEPBQACDw0IAQwBAAEKDgg=","v":"/wCUAAEBAQABARsABAEZAAUBGAAHARcABwEXAAoBEgABAQEACAEUAAIBAQAHARAAAQEDAAgBEgABAQMAAgECAAYBAQADAQsAAgEDAAEBAwADAQIABAEMAAEBBAACAQIABAEBAAIBAQABAQsAAgEEAAIBAgAEAQEAAwEMAAMBAgADAQIABAEBAAIBAQADAQkAAQEBAAQBAQABAQIADQEBAAEBBQATAQEABQEQAAEBDwA=","fire":[],"ports":[[67,14,29,148,23]],"doorInfo":[{"cells":[[14,29,148,23,8]],"branch":"","label":"南口 → 日记病房"}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[579,15]],"/wCUAAEBAQABARsABAEZAAUBGAAHARcABwEXAAoBFAAIARQAAgEBAAcBEAABAQMACAESAAEBAwACAQIABgEBAAMBCwACAQMAAQEDAAMBAgAEAQwAAQEEAAIBAgAEAQEAAgEBAAEBCwACAQQAAgECAAQBAQADAQwAAwECAAMBAgAEAQEAAgEBAAMBCQABAQEABAEBAAEBAgANAQEAAQEFABMBAQAFARAAAQEPAA=="]},"rooms":[{"key":"ruins","name":"魔女之家的残骸","rects":[[0,0,30,30]]}],"inlets":[{"points":[[14,17]],"sources":[[21,9,26]]},{"points":[[14,28]],"sources":[[68,40,28]]}],"landmarks":[[14,14,"残骸中的宝箱"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[464,465],[435,465],[464,854]],"seams":[],"caps":[[434,435],[884,854]],"jumps":[],"fires":[],"sites":[[434,435]],"destinations":[[0,884,854]],"arrivals":[[524,524],[854,854]],"gates":[]}]}},
"71": {"n":"胞子之森 · 分岔林道","w":90,"h":40,"g":"Aw8DADkPAQACDwEAAQ8DABYPAwA5DwEABA8DABYPAwA+DwMAFg8DADYPAgAGDwMAFg8DADcPAQAGDwMAFg8DAAkPAQAIDwEACA8BAAEPAgABDwEACw8DAAYPAwAGDwIAFw8DABIPAQAKDwQAAQ8BAAcPDgAFDwMAFw8DABwPBwABDwEABQ8PAAQPAwAXDwMAGw8KAAUPFgAXDwQAAw8LAAEPAgAJDwMAAQ8HAAUPBQAFDwMAAQ8HABcPAwADDxAAAg8CAAEPCQACDwQABA8FAAYPBQABDwQAFw8DAAMPGQABDwsAAw8GAAQPAQABDwgAGA8DAAMPGwAEDwYABA8FAAEPAQACDwEAAQ8HAAEPAQAXDwMAAw8EAAkPAwABDwsABA8DAAEPAQAFDwUABg8GAAEPAQACDwEAFA8DABMPBAABDwIAAQ8DAAcPAwAHDwYABA8BAAEPAwAZDwMABQ8BAAgPAQAHDwgABw8EAAYPBwAEDwUAGA8DAA0PAgADDwEABg8FAAcPBQAEDwkABA8FABcPAwAPDwEACg8CAAEPAQAIDwUAAw8JAAYPBAAWDwMABg8HAA4PBAAFDwEAAQ8DAAEPAQADDwoABQ8EAAkPAQACDwEACQ8DAAUPCgAMDwQAAg8KAAIPBQACDwUABA8FAAgPAQACDwEACQ8EAAMPDgAJDwIAAQ8OAAEPBAAFDwQAAw8FABMPAQABDwQAAw8OAAkPCAAEDwkAAg8BAAMPBAADDwUACA8DAAgPAQACDwMAAw8DAAcPBAAKDwUABw8IAAIPAQAEDwsACA8DAAsPAwADDwMAFQ8DAAEPAQAEDwEAAg8EAAIPAgAIDwoABw8EAAsPCQADDwIAEA8GAAMPAQADDwkABw8JAAcPBAACDwEAAg8BAAUPCQADDwQADg8GAAYPCQABDwIACg8EAAYPBAADDwEAAg8BAAUPCQADDwYACA8KAAYPDgAIDwQABQ8FAAkPAQADDwQAAg8DAAMPBgAFDwkAAg8BAAYPDwAHDwsAEQ8CAAMPAwADDxgABA8RAAUPBgAdDwMABQ8eAAQPCQADDwYAHg8EAAUPDwABDwwABQ8EAAEPDAAeDwUABA8OAAUPCgAGDxAACg8BAAIPAQAPDwYAAw8NAAgPBwAIDw8ACw8BAAIPAQAPDxAABA8BAAsPBAAKDw4AIA8JAAkPAQAZDwwAIw8HACYPCgAXDwEACw8BAAEPBAAFDwEAAg8BACAPBwAmDwMABg8BAAIPAQAgDwEALQ8CAAQPAQBTDwIABA8BAEMP","v":"AwADAT4AAwEWAAMBPgADARYAAwE+AAMBFgADATYAAgEGAAMBFgADATcAAQEGAAMBFgADAR0AAgEBAAEBCwADAQYAAwEGAAIBFwADAR0ABAEBAAEBBwAOAQUAAwEXAAMBHAAHAQEAAQEFAA8BBAADARcAAwEbAAoBBQAWARcABAEDAAsBAQACAQkAAwEBAAcBBQAFAQUAAwEBAAcBFwADAQMAEAECAAIBAQAJAQIABAEEAAUBBgAFAQEABAEXAAMBAwAZAQEACwEDAAYBBgAIARgAAwEDABsBBAAGAQQABQEGAAcBGQADAQMABAEJAAMBAQALAQQAAwEBAAEBBQAFAQYABgEZAAMBEwAEAQEAAgEBAAMBBwADAQcABgEEAAEBAQADARkAAwEWAAgBBwAEAQYABwEEAAUBGAADARkABQEHAAUBBAAJAQQABQEXAAMBGgACAQEAAQEIAAUBAwAJAQYABAEWAAMBBgAHAQ4ABAEFAAEBAQADAQEAAQEDAAoBBQAEARYAAwEFAAoBDAAEAQIACgECAAUBAgAFAQQABQEVAAQBAwAOAQkAAgEBAA4BAQAEAQUABAEDAAUBFQAEAQMADgEJAAgBBAAJAQYABAEDAAUBCAADAQsAAwEDAAMBBwAEAQoABQEHAAgBBwALAQgAAwELAAMBAwADARUAAwEBAAEBBwAEAQIAAgEIAAoBBwAEAQsACQEDAAIBEAAGAQcACQEHAAkBBwAEAQsACQEDAAQBDgAGAQYACQEBAAIBCgAEAQYABAEMAAkBAwAGAQgACgEGAA4BCAAEAQUABQENAAQBAgADAQMABgEFAAkBAgABAQYADwEHAAsBEQACAQMAAwEDABgBBAARAQUABgEdAAMBBQAeAQQACQEDAAYBHgAEAQUADwEBAAwBBQAEAQEADAEeAAUBBAAOAQUACgEGABABHQAGAQMADQEIAAcBCAAPAR4AEAEEAAEBCwAEAQoADgEgAAkBCQABARkADAEjAAcBJgAKASMAAQEBAAQBKQAHASYAAwEqAAEBLQACAVgAAgFIAA==","fire":[],"ports":[[38,17,39,72,1],[39,69,0,40,43],[74,4,0,12,28],[87,4,0,15,28]],"doorInfo":[{"cells":[[16,39,72,1,2],[17,39,72,1,2]],"branch":""},{"cells":[[68,0,40,43,8],[69,0,40,43,8],[70,0,40,43,8]],"branch":""},{"cells":[[3,0,12,28,8],[4,0,12,28,8],[5,0,12,28,8]],"branch":"已与希夏誓约"},{"cells":[[3,0,15,28,8],[4,0,15,28,8],[5,0,15,28,8]],"branch":"未与希夏誓约"}],"falls":[],"tone":[50,50,0,0],"inlets":[{"points":[[4,1]],"sources":[[74,13,29],[87,15,29]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[94,95],[158,159],[607,608],[773,787],[1492,1493],[1761,1762],[1805,1806],[1937,1941],[2166,2172],[2296,2297],[2442,2443],[2565,2566],[2623,2624],[2631,2655],[2714,2715],[2810,2811],[2899,2900],[2985,2989],[95,1805],[158,608],[607,787],[773,1493],[1492,1762],[1761,1941],[1806,2166],[1937,2297],[2172,2442],[2296,2566],[2443,2623],[2565,2655],[2624,2714],[2631,2811],[2715,2985],[2810,2900],[2899,2989],[2987,3437]],"seams":[],"caps":[[4,94],[69,159],[3527,3437]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3527,3437],[1,69,159],[2,4,94],[3,4,94]],"arrivals":[[94,94],[159,159],[3437,3437]],"gates":[]}]}},
"72": {"n":"胞子之森 · 中央林地支路","w":20,"h":20,"g":"CAABBAIAAQIQAAEEAgABAhAAAQQCAAECDAABBAQPAgAEDwECBwABBAUPAgAFDwECBQABBAIPCgACDwECBAABBAEPDAABDwECBAABBA4AAQIEAAEEAwABDwoAAQIDAAEEAQ8KAAEPAwABAgMAAQQBDw4AAQIDAAEEDwABDwECAgABBAwAAQ8CAAEPAQICAAEEAwACDwMAAQ8FAAEPAQABAgMAAQwBAAEPBQABDwcAAQIDAAEEBAABDwUAAg8DAAECBAABDAcAAQ8EAAEKAQgGAAMIAQwGAAEKAQgMAAYIGgA=","v":"CQACARIAAgESAAIBEgACARIAAgEOAAoBCQAMAQcADgEGAAMBAQAKAQYACgEBAAMBBgAOAQUADwEFAAwBAQACAQUAAwECAAMBAQAFAQEAAQEFAAEBAQAFAQEABwEFAAQBAQAFAQIAAwEGAAcBAQAEAQwABgEuAA==","fire":[],"ports":[[38,10,0,27,39]],"doorInfo":[{"cells":[[9,0,26,39,8],[10,0,27,39,8]],"branch":""}],"falls":[],"tone":[50,50,0,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[310,15]],"CQACARIAAgESAAIBEgACARIAAgEOAAoBCQAMAQcADgEGAAMBAQAKAQYACgEBAAMBBgAOAQUADwEFAAwBAQACAQUAAwECAAMBAQAFAQEAAQEFAAEBAQAFAQEABwEFAAQBAQACAQEAAgECAAMBBgAHAQEABAEMAAYBLgA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[29,30]],"seams":[],"caps":[[10,30]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,10,30]],"arrivals":[[29,29],[30,30]],"gates":[]}]}},
"73": {"n":"胞子之森 · 老骑士空地","w":40,"h":31,"g":"BAABBAECAQABBAECIAABBAEKAggDAAIIAQwBAhwAAQQBCgkAAQwBAhsAAQQBAgkAAQQBDwECGgABBAECCQABBAIPAQIZAAEEAQIJAAEEAQACDwECGAABBAECCQABBAYPAQIVAAEEAQ8BAgcAAQQBDwIACA8BAhEAAQQCDwECBQABBAIPBgAEDwECEQABBAQPAwAEDwUABw8BAg8AAQQEDwMABA8HAAUPAQIPAAEEAQADDwMABQ8GAAcPAQINAAEEBA8DAAIPDAAGDwECCwABBBkAAg8BBgIPAQIJAAEMGQABDwEGBg8BAgYAAQgBDAEPFwAMDwQAAQwXAAEPBgAFDwUAAQwoAAEMFQABDhIAAQgBDBIAAQoBBAgAAQoCCAkAAQwBAAIPDQABCgIACAgNABAI/wB3AA==","v":"BQADASIACQEeAAsBHQALAR0ACwEdAAsBHQALAR4ACQEBAAIBHQAHAQIABgEbAAMBBAAFARwAAwEEAAcBGgADAQUABgEaAAMBAgAMARMAGQEQABkBEgAXAREAFwEBAAYBCwAiAQcAFQEBAAsBCQASAQIACAENAAEBAgANAf8AnwA=","fire":[],"ports":[[38,39,18,1,17],[41,6,0,15,35],[18,20,11,8,18]],"doorInfo":[{"cells":[[39,17,1,17,6],[39,18,1,17,6]],"branch":""},{"cells":[[5,0,15,35,8],[6,0,15,35,8],[7,0,15,35,8]],"branch":""},{"cells":[[20,11,8,18,8]],"branch":"","condition":"先击败威廉"}],"falls":[],"tone":[50,50,0,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[46,47],[527,545],[585,586],[626,627],[707,718],[47,527],[500,540],[545,585],[586,626],[627,707],[718,758]],"seams":[],"caps":[[6,46],[460,500],[759,758]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,759,758],[1,6,46],[2,460,500]],"arrivals":[[46,46],[500,500],[718,718]],"gates":[708]}]},"gateNotes":[[28,17,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"74": {"n":"芋虫的居所","w":25,"h":30,"g":"VAABBAYPAQINAAEEDA8BAgoAAQQPDwECCAABBAUPBgAFDwECBgABBAEAAQ8MAAQPAQIFAAEEAQ8PAAMPAQIDAAEEAg8QAAIPAQIDAAEEAQ8SAAEPAQIDAAEEAQ8HAAMPCQABAgMAAQQLAAEPCAABAgMAAQQUAAECAwABBBQAAQIDAAEEFAABAgMAAQQUAAECBAABDBIAAQoFAAEEEgABAgYAAQwQAAEKCAABDA4AAQoKAAEMDAABCgwAAQgBDAgAAQoBCA8AAggBDAIAAQoCCBMAAQQCAAECFQABBAIAAQIVAAEEAgABAhUAAQQCAAECFQABBAIAAQIVAAEEAgABAgoA","v":"oAAGAQ8ADAEMAA8BCgAQAQgAEgEHAAcBAwAJAQUACwEBAAgBBQAUAQUAFAEFABQBBQAUAQYAEgEHABIBCAAQAQoADgEMAAwBDwAIARQAAgEXAAIBFwACARcAAgEXAAIBFwACARcAAgELAA==","fire":[],"ports":[[71,13,29,4,1],[37,12,12,45,46]],"doorInfo":[{"cells":[[12,29,4,1,2],[13,29,4,1,2]],"branch":""},{"cells":[[12,12,45,46,4]],"branch":"","storyTransfer":true,"condition":"渡渡的回程剧情中与她交谈","label":"剧情移动 → 血泪之池 · 主池"}],"falls":[],"tone":[25,25,0,0],"portRules":{"37/12/12":["positive","渡渡的回程"]},"inlets":[{"points":[[12,28]],"sources":[[90,15,0]]}],"guideSites":[[12,11,"希夏","74/6","走对第四个路口后，进居所与希夏交谈。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[260,262],[310,311],[336,337],[712,713],[260,310],[311,336],[337,712]],"seams":[],"caps":[[287,262],[738,713]],"jumps":[],"fires":[],"sites":[[287,262]],"destinations":[[0,738,713]],"arrivals":[[712,712]],"gates":[]},{"lines":[[260,262],[310,311],[336,338],[712,713],[260,310],[311,336],[313,713]],"seams":[],"caps":[[287,262],[312,313],[738,713]],"jumps":[],"fires":[],"sites":[[287,262]],"destinations":[[0,738,713],[1,312,313]],"arrivals":[[712,712]],"gates":[]}]}},
"75": {"n":"公爵宅 · 主厅","w":35,"h":70,"g":"dQABBAcPAQIaAAEEBw8BAhoAAQQHDwECGgABBAcPAQIaAAEEBwABAhoAAQQHAAECGgABBAcAAQIXAAEEAw8HAAECFwABBAMPBAACDwEAAQIXAAEECgABAhgAAggBDAcAAw8BAhcAAQQHAAMPAQIXAAEECgABAhcAAQQHAAEKAggYAAEEBwABAhoAAQQHAAECGgABBAEAAg8EAAECGgABBAcAAQIXAAEEAw8HAAECFwABBAMPAwACDwIAAQIXAAEEBgAEDwECGAACCAEMBAACDwEAAQIbAAcIPgABBAcPAQIaAAEEBw8BAhoAAQQHAAECGgABBAcAAQIXAAEEAw8HAAMPAQIUAAEEAw8BAAIPBAADDwECFAABBA0AAQIVAAIIAQwHAAEKAggYAAEEBwABAhoAAQQBDwYAAQIaAAEEAQ8GAAECGgABBAIPBQABAhoAAQQCDwUAAQIaAAEEAQ8DAAIPAQABAhoAAQQHAAECGgABBAcAAQIaAAEEBwABAhoAAQQHAAECGgABBAcAAQIaAAEEAQACDwQAAQIaAAEEBwABAhoAAQQHAAECGwABCAEMAwABCgEIHQABBAMAAQIeAAEEAwABAh4AAQQDAAECHgABBAMAAQIeAAEEAwABAhgAAQQGDwMABg8BAhIAAQQGDwMABg8BAhIAAQQPAAECEgABBA8AAQISAAEEBg8DAAYPAQISAAEEBg8DAAYPAQISAAEEBg8DAAYPAQISAAEEBQABDwMAAQ8BAAQPAQISAAEEDwABAhIAAQQBAAIPDAABAhIAAQQBAAEPCQACDwIAAQISAAEECwACDwIAAQITAAUIAQwDAAEKBQgZAAEEAwABAh4AAQQDAAECEAA=","v":"/wADAAcBHAAHARwABwEcAAcBHAAEAQIAAQEZAAoBHAAHARwABwEcAAoBGQAHARwABwEcAAcBHAABAQIABAEcAAcBHAAHARwAAwECAAIBGQAGASAABAGrAAcBHAAHARwABwEcAAEBAgAEARkADQEZAAcBHAAHAR0ABgEdAAYBHgAFAR4ABQEdAAMBAgABARwABwEcAAcBHAAHARwABwEcAAcBHAABAQIABAEcAAcBHAAHAR4AAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBGgAPARQADwEaAAMBIAADASAAAwEaAAUBAQADAQEAAQEYAA8BFAABAQIADAEUAAEBAQAJAQIAAgEUAAsBAgACARoAAwEgAAMBIAADAREA","fire":[],"ports":[[41,16,69,15,21],[76,22,15,1,7],[76,22,33,1,28],[77,10,12,18,5],[77,10,23,18,20],[77,10,33,18,37]],"doorInfo":[{"cells":[[15,69,15,21,2],[16,69,15,21,2],[17,69,15,21,2]],"branch":""},{"cells":[[22,15,1,7,6]],"branch":""},{"cells":[[22,33,1,28,6]],"branch":""},{"cells":[[10,12,18,5,4]],"branch":""},{"cells":[[10,23,18,20,4]],"branch":""},{"cells":[[10,33,18,37,4]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[431,439],[544,546],[816,818],[1166,1176],[433,818],[439,544],[1171,2396]],"seams":[],"caps":[[430,431],[547,546],[815,816],[1165,1166],[1177,1176],[2431,2396]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2431,2396],[1,547,546],[2,1177,1176],[3,430,431],[4,815,816],[5,1165,1166]],"arrivals":[[431,431],[546,546],[816,816],[1166,1166],[1176,1176],[2396,2396]],"gates":[]}]}},
"76": {"n":"公爵宅 · 东翼","w":23,"h":35,"g":"GgABBA4PAQIHAAEEDg8BAgcAAQQODwECBwABBAMAAQ8BAAIPAQAEDwIAAQIEAAQPDgABAgQABA8MAAIPAQIWAAECBAADCAEMBgACDwYAAQIHAAEEAwACDwEAAg8BAAIPAwABAgcAAQQDAAIPBAACDwMAAQIHAAEEDgABAgcAAQQFAAIPBwABAgcAAQQBAAIPAgACDwcAAQIHAAEEAg8HAAIPAwAFDwMAAQQBDwgAAg8DAAUPAwABBAMAAg8RAAEEAwACDwkAAQoECAMAAQQLAAIPAQABAgcAAQQBDwoAAQ8CAAECBwABBAEPBgACDwUAAQIHAAEEAwACDwIAAg8CAAMPAQIHAAEEAwACDwYAAw8BAgcAAQQBDwkABA8BAgcAAQQBDwYAAg8BAAECAw8BAgcAAQQHAAIPAQAEDwECBAAEDwsAAw8BAgQABA8LAAMPAQITAAMPAQIEAAMIAQwJAAIPAwABAgcAAQQJAAUPAQIHAAEECAACDwIAAg8BAggADggzAA==","v":"YAADAQEAAQECAAEBBAACAQkADgEJAAwBBwASAQkABgECAAYBCQADAQIAAQECAAEBAgADAQkAAwECAAQBAgADAQkADgEJAAUBAgAHAQkAAQECAAIBAgAHAQsABwECAAMBCgAIAQIAAwEJAAMBAgAOAQQAAwECAAkBCQALAQIAAQEKAAoBAQACAQoABgECAAUBCQADAQIAAgECAAIBDAADAQIABgENAAkBDgAGAQIAAQENAAcBAgABAQ0ACwEMAAsBCAAPAQwACQEOAAkBDgAIAVAA","fire":[],"ports":[[75,0,7,21,15],[75,0,28,21,33],[200,22,16,1,12]],"doorInfo":[{"cells":[[0,7,21,15,4]],"branch":""},{"cells":[[0,28,21,33,4]],"branch":""},{"cells":[[22,16,1,12,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[162,174],[197,201],[259,260],[328,329],[350,351],[385,389],[579,580],[645,648],[167,259],[174,197],[201,385],[260,329],[328,351],[350,580],[579,648]],"seams":[],"caps":[[161,162],[390,389],[644,645]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,161,162],[1,644,645],[2,390,389]],"arrivals":[[162,162],[389,389],[645,645]],"gates":[]}]}},
"77": {"n":"公爵宅 · 西翼","w":20,"h":45,"g":"LQABBAIAAQIQAAEEAgAMDwUAAQQCAAwPBQABBBMAAQQCAAEKCwgFAAEEAgABAhEAAgiLAAEECQ8BAgkAAQQJDwECCQABBAkPAQIJAAEEDA8HAAEEAw8GAAMPBwABBAMPEAABBAUPBAABCgIIBwABBAkPAQIKAAkIvgABBAkPAQIJAAEECQ8BAgkAAQQDAAIPBAADDwcAAQQBAAIPBgADDwcAAQQEAAIPDQABBAkAAQoCCAgACQhnAA==","v":"RAEMAAgBDADQAQkACwEJAAsBCQALAQwACAEDAAYBAwAIAQMAEQEFAA8BCQDTAQkACwEJAA4BAgAEAQMACQECAAYBAwAMAQIAkgE=","fire":[],"ports":[[78,7,2,5,33],[81,7,7,3,1],[19,7,7,3,1],[75,19,5,11,12],[75,19,20,11,23],[75,19,37,11,33]],"doorInfo":[{"cells":[[6,2,4,33,8],[7,2,5,33,8]],"branch":""},{"cells":[[6,7,2,1,2],[7,7,3,1,2]],"branch":"无限食物存活"},{"cells":[[6,7,3,1,2],[7,7,3,1,2]],"branch":"已击败无限食物"},{"cells":[[19,5,11,12,6]],"branch":""},{"cells":[[19,20,11,23,6]],"branch":""},{"cells":[[19,37,11,33,6]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[6,6],[7,6]],"sources":[[19,3,0],[81,3,0]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[66,67],[106,118],[126,127],[66,126]],"seams":[],"caps":[[47,67],[119,118],[147,127],[419,418],[759,758]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,47,67],[1,147,127],[2,147,127],[3,119,118],[4,419,418],[5,759,758]],"arrivals":[[66,66],[67,67],[118,118],[126,126],[127,127],[418,418],[758,758]],"gates":[]}]}},
"78": {"n":"公爵宅 · 西翼内侧","w":25,"h":35,"g":"IQ8BCgoIAQwNDwEGCg8BBgkPAQoDCAEECg8BBgkPAQYDDwEGAQACDwEAAg8EAAEGCQ8BBgMPAQYIAAIPAQIFCAQPAQYDAAEPAQACDwEAAg8EAAoPAQYDAAEPCgAKDwEGBQACDwEAAg8KAAQPAQYNAAEPAQoFCAQPAQIDCAEMAQACDwEAAg8CAAIPAQYNDwECCggBBJ4PAQoNCAEMCg8BBg0PAQYKDwEGDQ8BBgoPAQYNDwEGCg8BBg0AAQYKDwEGDQABBgoPAQYNAAEGCg8BBg0AAQIHCAMPAQYNAAsPAQYNAAsPAQYVAAMPAQYNAAEKBwgDDwEGDQABBgoPAQYNAAEGCg8BBg0AAQYKDwEGAgABCgoIAQQKDwEGAgABAgoAAQQHDw==","v":"bQABAQIAAQECAAQBDwAIAQ0AAwEBAAEBAgABAQIABAELAAMBAQAKAQsABQECAAEBAgAKAQUADQEQAAEBAgABAQIAAgH/ACAADQEMAA0BDAANAQwADQEMAA0BDAANAQwAFQEEAA0BDAANAQwADQEMAA0BDAACARcAAgETAA==","fire":[[6,7]],"ports":[[77,5,34,7,3],[79,24,8,11,18],[79,24,28,11,33]],"doorInfo":[{"cells":[[4,34,6,3,2],[5,34,7,3,2]],"branch":""},{"cells":[[24,8,11,18,6]],"branch":""},{"cells":[[24,28,11,33,6]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[156,157],[184,193],[207,209],[218,223],[705,723],[829,830],[157,207],[184,209],[193,218],[705,830]],"seams":[],"caps":[[181,156],[224,223],[724,723],[855,830]],"jumps":[],"fires":[[181,156]],"sites":[],"destinations":[[0,855,830],[1,224,223],[2,724,723]],"arrivals":[[223,223],[723,723],[829,829],[830,830]],"gates":[]}]}},
"79": {"n":"公爵宅 · 晚餐会门前","w":35,"h":45,"g":"dQABBAIPAwACDwECGgABBAIPAwACDwECGgABBAIPAwACDwECGgABBAIPAwACDwECGgABBAcAAQIaAAEEBwABAhoAAQQHAAECGgABBAIPAwACDwECGgABBAMAAg8CAAECGgABBAMABA8BAhoAAQQEAAIPAQABAhoAAQQHAAECGgABBAcAAQIXAAEEAw8BAAIPBAABAhcAAQQDDwcAAQIXAAEECgABAhgAAggBDAUAAg8BAhoAAQQHAAECGgABBAcAAQIaAAEEBwABAhoAAQQHAAcPAQITAAEEAQACDwQABw8BAhMAAQQNAAEPAQITAAEEDQABDwECEwABBAcAAQoGCBQAAQQEAAIPAQABAhoAAQQHAAECGgABBAcAAQIXAAEEAw8HAAECFwABBAMPAQACDwQAAQIXAAEECgABAhgAAggBDAcAAQIaAAEEBQABDwEAAQIaAAEEAQ8GAAECGgABBAEPBAACDwECGgABBAIPAwACDwECGgABBAIPAgADDwECGgABBAMPAQADDwECGgABBAcPAQIaAAEEBw8BAhoAAQQHDwECGgABBAcPAQIOAA==","v":"dgECAAMBAgAcAQIAAwECABwBAgADAQIAHAECAAMBAgCFAQIAAwECAB8BBAAfAQQAIAECAGABAwABAQIAHQEDAEsBAgCMAQcAFgECAAQBBwAiAQEAIgEBADwBAgBgAQMAIAEDAAEBAgBrAQEAHQEBACIBAQAEAQIAHAECAAMBAgAcAQIAAgEDABwBAwABAQMAHAEHABwBBwAcAQcAHAEHAA8B","fire":[],"ports":[[78,10,18,23,8],[78,10,33,23,28],[80,16,6,15,28]],"doorInfo":[{"cells":[[10,18,23,8,4]],"branch":""},{"cells":[[10,33,23,28,4]],"branch":""},{"cells":[[15,6,15,28,8],[16,6,15,28,8],[17,6,15,28,8]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[16,8]],"sources":[[80,15,26]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[295,296],[398,400],[641,643],[1166,1168],[261,296],[295,400],[398,1168]],"seams":[],"caps":[[226,261],[640,641],[1165,1166]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,640,641],[1,1165,1166],[2,226,261]],"arrivals":[[296,296],[641,641],[1166,1166]],"gates":[261]}]},"gateNotes":[[16,7,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"80": {"n":"晚餐会","w":30,"h":30,"g":"/wDKAAEEDw8BAg0AAQQPDwECDQABBA8PAQINAAEEDw8BAg0AAQQPAAECDQABBA8AAQINAAEEBQABDwkAAQINAAEECgAEDwEAAQINAAEEDwABAg0AAQQPAAECDQABBA8AAQINAAEEDwABAg4ABQgBDAMAAQoFCBQAAQQDAAECGQABBAMAAQIMAA==","v":"/wD/AEQADwEPAA8BDwAFAQEACQEPAAoBBAABAQ8ADwEPAA8BDwAPAQ8ADwEVAAMBGwADARsAAwENAA==","fire":[],"ports":[[79,15,26,16,8],[79,15,29,16,8]],"doorInfo":[{"cells":[[14,26,16,8,2],[15,26,16,8,2],[16,26,16,8,2]],"branch":""},{"cells":[[14,29,16,8,2],[15,29,16,8,2],[16,29,16,8,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0,"1":1,"31":31,"71":31,"100":31},"terrainVariants":{"0":[[[615,15]],"/wD/AEQADwEPAAcBAQAHAQ8ABQEBAAkBDwAKAQQAAQEPAA8BDwAPAQ8ADwEPAA8BFQADARsAAwEbAAMBDQA="],"1":[[[591,15],[615,15]],"/wD/AEQADQEBAAEBDwAHAQEABwEPAAUBAQAJAQ8ACgEEAAEBDwAPAQ8ADwEPAA8BDwAPARUAAwEbAAMBGwADAQ0A"],"31":[[[591,15]],"/wD/AEQADQEBAAEBDwAPAQ8ABQEBAAkBDwAKAQQAAQEPAA8BDwAPAQ8ADwEPAA8BFQADARsAAwEbAAMBDQA="]},"guideSites":[[15,26,"晚餐会入口剧情","80/17","从篝火这一层走上方的右门，进下一间后往北。进入晚餐会，从南门往上走会先触发夫人的事件。"],[15,20,"公爵夫人·列车票","80/14","和平路线先安慰她，献上看不见的胡椒和肉，再与夫人交谈。若已击败或监禁她，调查桌边的发光点取票。"]],"walkways":{"bands":{"0":0,"1":0,"31":1,"71":1,"100":1},"variants":[{"lines":[[825,855]],"seams":[],"caps":[[795,825],[885,855]],"jumps":[],"fires":[],"sites":[[795,825],[615,615]],"destinations":[[0,795,825],[1,885,855]],"arrivals":[[855,855]],"gates":[615]},{"lines":[[825,855]],"seams":[],"caps":[[795,825],[885,855]],"jumps":[],"fires":[],"sites":[[795,825],[615,615]],"destinations":[[0,795,825],[1,885,855]],"arrivals":[[855,855]],"gates":[]}]}},
"81": {"n":"地下室 · 无限食物","w":37,"h":20,"g":"AQABBAIAAQIIAAEEEw8BAgQAAQQCAAECCAABBBMPAQIEAAEEAgABAggAAQQTDwECBAABBAIAAQIIAAEEEw8BAgQAAQQBDwEAAQIIAAEEEw8BAgQAAQQCAAECCAABBBMPAQIEAAEEAgABAggAAQQTDwECBAABBAIAAQIIAAEEEw8BAgQAAQQBDwEAAQIIAAEEEw8BAgQAAQQCAAECCAABBAkPAQAJDwECBAABBAIAAQIIAAEECQ8BAAkPAQIEAAEEAgABAggAAQQJDwEACQ8BAgQAAQQCABMPAQAJDwECBAABBAEPAQATDwEACQ8BAgQAAQQZAAYPAQIEAAEEGQAGDwECBQAfCHMA","v":"AgACASMAAgEjAAIBIwACASQAAQEjAAIBIwACASMAAgEkAAEBIwACARMAAQEPAAIBEwABAQ8AAgETAAEBDwACARMAAQEQAAEBEwABAQ8AGQEMABkBngA=","fire":[],"ports":[[77,3,0,7,6],[19,23,8,23,9],[82,23,8,12,1]],"doorInfo":[{"cells":[[2,0,6,6,0],[3,0,7,6,0]],"branch":""},{"cells":[[23,8,23,9,8]],"branch":"公爵夫人已被杀或被监禁"},{"cells":[[23,8,12,1,8]],"branch":"公爵夫人仍在馆内，选择进入"}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[23,9]],"sources":[[82,12,0]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[39,40],[521,541],[40,521],[356,541]],"seams":[],"caps":[[3,40],[319,356]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3,40],[1,319,356],[2,319,356]],"arrivals":[[39,39],[40,40],[356,356]],"gates":[151,299,484]}]},"gateNotes":[[3,4,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"],[3,8,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"],[3,13,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"]]},
"82": {"n":"食道","w":40,"h":37,"g":"DA8BACcPAQAnDwEAJw8BACcPAQAnDwEAJw8BACcPAQAnDwEAJw8BACcPAQAnDwEAJw8BAAgPAgAdDwEACA8DABQPBAABDwcABQ8DAAQPBwABDwQABA8NAAQPAwAEDwwABA8DAAEPAwADDwMABA8DAAQPAwAODwEAAw8BAAUPAQAGDwEABg8BAA8PAQADDwEABQ8BAAYPAQAGDwEADw8BAAMPAQAFDwEABg8BAAYPAQAPDwEAAw8BAAUPAQAGDwEABg8BAA8PAQADDwEABQ8BAAYPAQAGDwEADw8BAAMPAQAFDwEABg8BAAYPAQAPDwEAAw8BAAUPAQAGDwEABg8BAA8PAQADDwEABQ8BAAYPAQAGDwEADQ8BAAEPAQADDwEABQ8BAAYPAQAGDwEADA8FAAEPAwADDwMABA8FAAEPBAALDwUAAQ8DAAMPAwAEDwoACw8FAAIPAgAEDwIABA8BAAEPBQABDwIACw8FAAEPAwAlDwMAJQ8DACUPAwADDwEAAQ8YAAgPAwADDxoACA8HAAEPAgAeDwgAAQ8BAD4P","v":"DAABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAScAAQEnAAEBJwABAQgAAgEdAAEBCAADARQABAEBAAcBBQADAQQABwEBAAQBBAANAQQAAwEEAAwBBAADAQEAAwEDAAMBBAADAQQAAwEOAAEBAwABAQUAAQEGAAEBBgABAQ8AAQEDAAEBBQABAQYAAQEGAAEBDwABAQMAAQEFAAEBBgABAQYAAQEPAAEBAwABAQUAAQEGAAEBBgABAQ8AAQEDAAEBBQABAQYAAQEGAAEBDwABAQMAAQEFAAEBBgABAQYAAQEPAAEBAwABAQUAAQEGAAEBBgABAQ8AAQEDAAEBBQABAQYAAQEGAAEBDQABAQEAAQEDAAEBBQABAQYAAQEGAAEBDAAFAQEAAwEDAAMBBAAFAQEABAELAAUBAQADAQMAAwEEAAoBCwAFAQIAAgEEAAIBBAABAQEABQEBAAIBCwAFAQEAAwElAAMBJQADASUAAwEDAAEBAQAYAQgAAwEDABoBCAAHAQEAAgEeAAgBAQABAT4A","fire":[],"ports":[[81,12,0,23,9],[42,39,15,1,10],[42,39,33,1,29],[83,3,25,3,3]],"doorInfo":[{"cells":[[12,0,23,9,2]],"branch":""},{"cells":[[39,14,1,10,6],[39,15,1,10,6]],"branch":""},{"cells":[[39,32,1,29,6],[39,33,1,29,6]],"branch":""},{"cells":[[3,25,3,3,2]],"branch":"","mechanism":"foodShortcut"}],"falls":[{"k":"ring","p":[[4,16]],"t":[0,0,10]},{"k":"ring","p":[[6,16]],"t":[0,0,10]},{"k":"ring","p":[[8,16]],"t":[0,0,10]},{"k":"ring","p":[[10,16]],"t":[0,0,10]},{"k":"ring","p":[[14,16]],"t":[0,0,10]},{"k":"ring","p":[[16,16]],"t":[0,0,10]},{"k":"ring","p":[[21,16]],"t":[0,0,10]},{"k":"ring","p":[[23,16]],"t":[0,0,10]},{"k":"ring","p":[[28,16]],"t":[0,0,10]},{"k":"ring","p":[[30,16]],"t":[0,0,10]}],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[570,574],[604,610],[614,616],[621,623],[628,638],[1043,1046],[1048,1050],[1054,1056],[1061,1065],[1067,1070],[1105,1107],[1334,1358],[1370,1374],[52,572],[570,610],[574,614],[598,638],[605,1045],[609,1049],[615,1055],[622,1062],[629,1069],[1050,1370],[1065,1105],[1067,1107],[1318,1358],[1334,1374]],"seams":[],"caps":[[12,52],[639,638],[644,604],[646,606],[648,608],[650,610],[654,614],[656,616],[661,621],[663,623],[668,628],[670,630],[1003,1043],[1359,1358]],"jumps":[[644,1044,"ring",604,1044],[646,1046,"ring",606,1046],[648,1048,"ring",608,1048],[650,1050,"ring",610,1050],[654,1054,"ring",614,1054],[656,1056,"ring",616,1056],[661,1061,"ring",621,1061],[663,1063,"ring",623,1063],[668,1068,"ring",628,1068],[670,1070,"ring",630,1070]],"fires":[],"sites":[],"destinations":[[0,12,52],[1,639,638],[2,1359,1358],[3,1003,1043]],"arrivals":[[52,52],[598,598],[1043,1043],[1318,1318]],"gates":[1043]}]}},
"83": {"n":"食殖器官","w":45,"h":65,"g":"Jw8DACoPAwAGDwEAIw8DAAUPAgAjDwMABQ8CACMPAwAFDwIAIw8DAAUPAgAjDwMABQ8CACMPAwAGDwIAIQ8EAAYPAwAgDwMABw8DACAPAwAIDwMAHg8DAAoPAwAdDwIADA8DAAgPBAADDwYABg8CAA4PAwAFDwYAAw8HAAUPAgAODwgAAQ8BAAEPAQABDwUAAQ8BAAEPAgABDwcADg8IAAEPAQABDwEAAQ8FAAEPAQABDwIAAQ8DAAIPAgAODwMAAg8VAAQPAgANDwMAAw8EAAEPAwADDwkABA8CAA0PAwAFDwEAAw8CAAMPAQABDwIAAg8BAAYPAgANDwIABg8BAAMPAgADDwEAAQ8CAAIPAQAGDwIADQ8CAAQPFAAFDwEADQ8CAAUPAgABDwEAAQ8HAAMPAgAHDwEADQ8CAAUPAgABDwEAAQ8HAAMPAgAHDwEADQ8CAAYPEAAHDwEADQ8CAAYPAwABDwIAAg8BAAEPAQABDwMACA8CAAwPAwAGDwIAAQ8CAAIPAQABDwEAAQ8CAAkPAgAMDwMABw8LAAkPAwAMDwIACQ8CAAEPAwABDwIACg8DAA0PAQAMDwMADQ8CAA4PAQANDwEADg8CAA4PAQANDwEADg8CAA4PAQANDwEADg8CAA4PAQAMDwMADg8BAA4PAQAMDwMADg8CAA0PAQAMDwMADg8CAA0PAgAMDwEADw8CAA0PAgAMDwEADw8CAA0PAgAMDwEADw8CAAoPBQAMDwEADg8GAAcPBQAMDwEADg8GAAcPBAANDwEADg8FABkPAQAsDwEALA8BACUPAgAFDwEABQ8CAB0PAwAFDwEABQ8DABwPAwAEDwMABA8DABwPBAADDwMAAw8EABwPEQAdDw8AIw8FACgPBQD/D/8PMg8=","v":"JwADASoAAwEGAAEBIwADAQUAAgEjAAMBBQACASMAAwEFAAIBIwADAQUAAgEjAAMBBQACASMAAwEGAAIBIQAEAQYAAwEgAAMBBwADASAAAwEIAAMBHgADAQoAAwEdAAIBDAADAQgABAEDAAYBBgACAQ4AAwEFAAYBAwAHAQUAAgEOAAgBAQABAQEAAQEBAAUBAQABAQEAAgEBAAcBDgAIAQEAAQEBAAEBAQAFAQEAAQEBAAIBAQADAQIAAgEOAAMBAgAVAQQAAgENAAMBAwAEAQEAAwEDAAkBBAACAQ0AAwEFAAEBAwACAQMAAQEBAAIBAgABAQYAAgENAAIBBgABAQMAAgEDAAEBAQACAQIAAQEGAAIBDQACAQQAFAEFAAEBDQACAQUAAgEBAAEBAQAHAQMAAgEHAAEBDQACAQUAAgEBAAEBAQAHAQMAAgEHAAEBDQACAQYAEAEHAAEBDQACAQYAAwEBAAIBAgABAQEAAQEBAAMBCAACAQwAAwEGAAIBAQACAQIAAQEBAAEBAQACAQkAAgEMAAMBBwALAQkAAwEMAAIBCQACAQEAAwEBAAIBCgADAQ0AAQEMAAMBDQACAQ4AAQENAAEBDgACAQ4AAQENAAEBDgACAQ4AAQENAAEBDgACAQ4AAQEMAAMBDgABAQ4AAQEMAAMBDgACAQ0AAQEMAAMBDgACAQ0AAgEMAAEBDwACAQ0AAgEMAAEBDwACAQ0AAgEMAAEBDwACAQoABQEMAAEBDgAGAQcABQEMAAEBDgAGAQcABAENAAEBDgAFARkAAQEsAAEBLAABASUAAgEFAAEBBQACAR0AAwEFAAEBBQADARwAAwEEAAMBBAADARwABAEDAAMBAwAEARwAEQEdAA8BIwAFASgABQH/AP8AMgA=","fire":[],"ports":[[84,40,0,54,28],[82,3,2,3,26]],"doorInfo":[{"cells":[[39,0,54,28,8],[40,0,54,28,8],[41,0,54,28,8]],"branch":""},{"cells":[[3,2,3,26,2]],"branch":"","activates":"foodShortcut"}],"falls":[],"tone":[-34,-34,-34,0],"controls":[[3,2,"foodShortcut"]],"guideSites":[[3,2,"食殖器官西北捷径口","83/6","从胃袋篝火出发走东北口进肠内，穿过肠内进入食殖器官后一路向西北，经「是捷径啊。」助言走到西北角 (3, 2) 出口。"],[22,50,"Boss · 孕妇蛋糕","83/31","从胃袋东北口穿过肠内进入食殖器官。西北角 (3, 2) 出口穿回食道一次即可打通食道左下 (3, 25) 的直达捷径；一路向南穿过雾门 (22, 37) 迎战孕妇蛋糕。"]],"landmarks":[[22,50,"雾门后 · 孕妇蛋糕"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[84,85],[363,364],[398,399],[409,410],[500,501],[532,533],[546,547],[592,593],[621,622],[638,639],[684,689],[706,711],[779,796],[1235,1237],[84,399],[138,363],[364,409],[398,533],[410,500],[501,546],[532,622],[547,592],[593,638],[621,711],[639,684],[689,779],[706,796],[785,1235],[1237,2272]],"seams":[],"caps":[[40,85],[93,138]],"jumps":[],"fires":[],"sites":[[2272,2272],[93,138],[93,138],[2272,2272]],"destinations":[[0,40,85],[1,93,138]],"arrivals":[[85,85],[138,138]],"gates":[1687,2272]}]},"gateNotes":[[22,37,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"84": {"n":"肠内","w":60,"h":30,"g":"/w+3DwQANw8EAAEPAQAZDwEAAg8CAAwPAQABDwEAAQ8BAAgPBQALDwQACg8DAA4PBAAIDwMAAQ8DAAkPBQAKDwYACw8FAAcPAwABDwEAAQ8BAAkPBgAKDwEAAQ8CAAEPAQAJDwYABw8HAAkPAgABDwMACQ8HAAkPAgABDwQABg8HAAkPBAABDwEACQ8IAAgPBwAGDwUAAQ8BAAsPBAAIDwcAAQ8BAAgPBgABDwEABQ8HAAkPBgAJDwUAAQ8CAAgPAgACDwMABQ8DAAIPAwAJDwIAAQ8DAAkPCAAJDwcABA8DAAIPAwAJDwYACQ8DAAEPBAAIDwQAAQ8EAAMPAwACDwQACA8GAAkPCAAIDwIAAQ8BAAIPCAAEDwMABw8GAAEPAQAGDwQABA8DAAcPAwADDwgABQ8DAAUPBQABDwUABA8CAAYPAwAHDwMABA8CAAEPAwAGDwUAAQ8FAAQPBgABDwQABQ8DAAgPAgAEDwQAAQ8BAAYPCQABDwEABQ8JAAUPAwAIDwMABQ8EAAgPCgAFDwkABQ8EAAgPAgASDwcACA8HAAYPBAAIDwIAIg8EAAgPBAAIDwIALQ8FAAgPAgAtDwUACA8CAC0PBQAIDwIALQ8FAAMP","v":"/wC3AAQBNwAEAQEAAQEZAAEBEAABAQEAAQEKAAUBCwAEAQoAAwEOAAQBCAADAQEAAwEJAAUBCgAGAQsABQEHAAMBAQABAQEAAQEJAAYBCgABAQEAAgEBAAEBCQAGAQcABwEJAAIBAQADAQkABwEJAAIBAQAEAQYABwEJAAQBAQABAQkACAEIAAcBBgAFAQEAAQELAAQBCAAHAQEAAQEIAAYBBwAHAQkABgEJAAUBAQACAQgAAgECAAMBBQADAQIAAwEJAAIBAQADAQkACAEJAAcBBAADAQIAAwEJAAYBCQADAQEABAEIAAQBAQAEAQMAAwECAAQBCAAGAQkACAEIAAIBAQABAQIACAEEAAMBBwAGAQEAAQEGAAQBBAADAQcAAwEDAAgBBQADAQUABQEBAAUBBAACAQYAAwEHAAMBBAACAQEAAwEGAAUBAQAFAQQABgEBAAQBBQADAQgAAgEEAAQBAQABAQYACQEBAAEBBQAJAQUAAwEIAAMBBQAEAQgACgEFAAkBBQAEAQgAAgESAAcBCAAHAQYABAEIAAIBIgAEAQgABAEIAAIBLQAFAQgAAgEtAAUBCAACAS0ABQEIAAIBLQAFAQMA","fire":[],"ports":[[42,6,29,49,1],[83,54,29,40,1]],"doorInfo":[{"cells":[[5,29,49,1,2],[6,29,49,1,2]],"branch":""},{"cells":[[52,29,40,1,2],[53,29,40,1,2],[54,29,40,1,2],[55,29,40,1,2],[56,29,40,1,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[917,923],[976,977],[1025,1031],[1091,1092],[1103,1104],[1128,1134],[1152,1156],[1172,1177],[1186,1188],[1205,1206],[1224,1225],[1231,1232],[1237,1241],[1285,1287],[1289,1291],[1301,1303],[1305,1306],[1347,1349],[1363,1365],[917,977],[923,1103],[976,1156],[1025,1205],[1031,1091],[1092,1152],[1104,1224],[1128,1188],[1134,1734],[1172,1232],[1177,1237],[1186,1306],[1206,1686],[1225,1285],[1231,1291],[1241,1301],[1287,1347],[1289,1349],[1303,1363],[1305,1365]],"seams":[],"caps":[[1746,1686],[1794,1734]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1746,1686],[1,1794,1734]],"arrivals":[[1686,1686],[1734,1734]],"gates":[]}]}},
"85": {"n":"隔离房间","w":25,"h":119,"g":"/w+YDwoADQ8OAAYPBAgBDA4AAQoFCAQAAQYOAAEGCQABBg4AAQYJAAEGDgABBgkAAQYOAAEGCQABBg4AAQYJAAECBggBDAEAAQoFCAEEEAABBgEAAQYVAAEKAQQBAAEGFQABBgEPAQABBhUAAQYBDwEAAQYUAAEKAQQCAAECAQwTAAEGAQ8CAAEPAQYTAAEGAQ8CAAEPAQYTAAEGAQ8DAAEGEwABBgQAAQYTAAEGAQ8CAAEPAQYTAAEGBAABBg4AAQ4BCgIIAQwBAgEIAQwBAAEOAQoBCAEMAQoBCAEMCQABBgcPAQAGDwEOCQABBgcPAQAGDwEGCQABDgcPAQAGDwEOCQABBgcPAQAGDwEGCQABBgcPAQAGDwEOCQABBgcPAQAGDwEGCQABBgcPAQAGDwEGCQABBgEAAQ8GAAEPAgABDwIAAQYJAAEOAwABDwoAAQYJAAEGAQ8LAAEPAQABDgkAAQYOAAEGCQABBgEPDQABBgkAAQYDAAEPBQABDwMAAQ8BBgkAAQoCCAEMAg8EAAEPAQoCCAEMAQYJAAcPAwAGDwkABg8DAAcPCQAGDwQABg8JAAYPAgAIDwkABQ8BDgQABg8JAAUPAQYBDwIAAQ8BDgUPCQAFDwEGBAABBgUPCQAFDwEGAwABDwEGBQ8JAAUPAQYBDwMAAQYFDwkABQ8BAgEMAQABCgEIAQQFDwkAAQ4GDwEABw8BDgkAAQYGDwEABw8BBgkAAQYGDwEABw8BBgkAAQYGDwEABw8BBgkAAQYGDwEABw8BBgkAAQYGDwEABw8BBgkAAQYGDwEABw8BBgkAAQYDDwIAAQ8CAAIPAQABDwIAAQYJAAEGAwABDwYAAQ8BAAEPAQABBgkAAQYBDwEAAQ8LAAEGCQABBgIAAQ8IAAIPAQABBgkAAQYCDwkAAQ8BAAEPAQYJAAEGAgACDwUAAg8BAAIPAQYJAAECBAgBDAQAAQoECAEECQAFDwEGAwABDwEGBQ8JAAUPAQYBDwIAAQ8BBgUPCQAFDwEGBAABBgUPCQAFDwEGBAABBgUPCQAFDwEGAwABDwEGBQ8JAAUPAQYBDwMAAQYFDwkABQ8BBgEPAwABBgUPCQAFDwEGBAABBgUPCQAFDwEGAwABDwEGBQ8JAAUPAQYBDwMAAQYFDwkABQ8BAgEIAQwBAAEKAQQFDwkAAQ4HDwEABg8BDgkAAQYHDwEABg8BBgkAAQYHDwEABg8BBgkAAQYHDwEABg8BBgkAAQYHDwEABg8BBgkAAQYHDwEABg8BBgkAAQYHDwEABg8BBgkAAQYGDwIABg8BBgkAAQYEDwYABA8BBgkAAQYDDwkAAg8BBgkAAQYDDwgAAw8BBgkAAQYDDwgAAw8BBgkAAQYEDwUABQ8BBgkAAQIECAEMAwABDwEKBAgBBA4AAQYEAAEGEwABBgEPAwABBhMAAQYEAAEGEwABBgEPAgABDwEGEwABBgEPAwABBhMAAQYDAAEPAQYTAAEGAQ8DAAEGEwABBgMAAQ8BBhMAAQYBDwMAAQYTAAEGBAABBhMAAQYBDwIAAQ8BBhMAAQYBDwIAAQ8BBhMAAQIBCAEMAQABCgEEFQABBgEAAQYWAAEGAQABBhYAAQYBAAEGFgABBgEAAQYWAAEGAQABBhYAAQYBAAEGCwA=","v":"/wCYAAoBDQAOAQsADgELAA4BCwAOAQsADgELAA4BCwAOARIAAQEYAAEBGAABARgAAQEYAAEBFwACARcAAgEXAAIBFwADARUABAEWAAIBFgAEARcAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBEQABAQEABgEBAAIBAQACAQsAAwEBAAoBDAALAQEAAQELAA4BDAANAQsAAwEBAAUBAQADAREABAEWAAMBFQADARYABAEVAAIBFwAEARYAAgEWAAQBFQADARcAAwEWAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARUAAgEBAAIBBAACAQ8ABgEBAAEBAQABAQ4ACwEOAAgBAgABAQ0ACQESAAUBFQAEARUAAwEXAAIBFgAEARUABAEVAAMBFwADARYAAwEVAAQBFQADARcAAwEXAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARcAAgEVAAYBEgAJARAACAERAAgBEgAFARUAAwEWAAQBFgADARUABAEWAAIBFwADARUAAwEXAAMBFQADARcAAwEVAAQBFgACARcAAgEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBDAA=","fire":[],"ports":[[69,12,118,30,23]],"doorInfo":[{"cells":[[12,118,30,23,0]],"branch":"","label":"南口 → 四楼宽楼梯"}],"falls":[],"tone":[-34,-34,-34,0],"rooms":[{"key":"isolation","name":"四楼 · 隔离房间（伊迪丝）","rects":[[0,0,25,119]]}],"landmarks":[[12,23,"雾门后 · 钝色大鹫伊迪丝"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1111,1112],[1711,1712],[587,1112],[1111,1711],[1712,2937]],"seams":[],"caps":[[2962,2937]],"jumps":[],"fires":[],"sites":[[587,587]],"destinations":[[0,2962,2937]],"arrivals":[[2937,2937]],"gates":[612]}]},"gateNotes":[[12,24,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"86": {"n":"鱼市场 · 主街","w":70,"h":88,"g":"/w//D/8PaQ8BABsPAQApDwIAEA8BAAIPBQABDwQACQ8DABgPCAALDwIAAw8FAAEPBwAGDwUAFg8IAAkPFQAFDwUABw8JAAYPBAADDwEACQ8SAAgPFQAGDwQAAw8BAAkPEgAIDwoAAQ8KAAYPCAAJDwsADw8VAAYPCAAJDwsADw8VAAYPCAAJDwIAAQ8FAAEPAgAPDxUABg8IAAkPCwAeDwYABg8IAAkPCwAeDwYABg8IAAkPBQABDwUAHg8GAAYPCAAJDwsAHg8QAAIPAgAJDwsAHg8QAAIPAgAJDwsAHg8UAAkPAgABDwUAAQ8CADsPCwA7DwsAOw8LADIPFAAyDxoALA8eACIPJAAiDyQAIg8OAAQPEgAiDw0ABg8RACIPDAACDwQAAg8QACIPDAABDwYAAQ8QACIPCAAXDwUAIg8IABcPBQAgDwoAFw8FAAkPAQAKDxYAFw8GAAEPAwADDwIABQ8BAAQPEgAbDwoADg8TAAoPAQAQDwoACA8BAAUPEwAbDwoAAg8BAAIPAQABDwIABQ8GAAEPBgAhDwoAAQ8CAAEPAgAGDwEAAQ8NACEPBQATDw0AIQ8FABMPDQAiDwQAEw8NABMPAgAMDwUAEw8DAAUPBQALDwQABA8CAA0PBAATDwMABQ8FAAsPBwAEDwIAAQ8HAAIPBAASDwQABg8EAAsPAgACDwcADA8EAA4PAgACDwQABg8EAAsPAgACDw4ABA8EAAwPAQACDwgABg8EAAQPAQAGDwgAAg8IAAQPBAAMDwEAAg8IAAYPBAAGDw0AAg8GABYPCwAGDwQAAw8YABYPDAAFDwMABA8MAAIPCgAWDw0ABA8DAAQPBQAFDwIAAg8GAAIPAgAWDwEAAw8FAAIPAgAEDwQAAw8FAAUPCgACDwIAFg8BAAoPAgAEDwwABQ8FAAIPBwAWDwEACw8RAAUPBQACDwcAFg8BAAsPEQAFDwwAGA8BAAQPAQABDwEABA8RAAUPDAAYDwEACw8KAAYPAQAJDwgAFQ8EAAsPCgAGDwEACQ8IABUPBAALDwoABg8BAAkPCAATDwEAEA8KAAYPAQAJDwgAEw8BABAPBgAKDwEACQ8IACUPBQAKDwEACQ8IACUPBQACDwIAEA8IAAgPAQAcDwUAFA8JAAMPCAABDwMAFQ8GABMPGAAIDwEADA8GABMPGAAIDxMABQ8mAAMPGAAFDyUABg8WAAUPJQAHDxUABQ8mAAYPFAABDwEABg8kAAUPAgADDwIAAw8CAAMPBgAMDwgABA8CABcPFQACDwEAAQ8BAAgPBgAGDwEAGg8IAAIPBgABDwQABQ8EAAIPAQACDwEAAg8EABYPAQAGDwMAAw8BAAIPAQADDwQABw8BAAQPAQABDwEAAg8BAAEPAQAEDwEAFw8EAAIPBQAEDwYABg8BAAEPAQAEDwEAAQ8BAAIPAQABDwEABA8BABYPBgABDwEAAg8CAAQPBQACDwQAAw8BAAQPAQAGDwEABA8BABYPAQAEDwEABQ8BAAMPBgABDwYAAg8BAAQPAQAEDwEAAQ8BAAQPAQAVDw==","v":"/wD/AP8AaQABARsAAQEpAAIBEwAFAQEABAEJAAMBGAAIAQsAAgEDAAUBAQAHAQYABQEWAAgBCQAVAQUABQEHAAkBBgAEAQMAAQEJABIBCAAVAQYABAEDAAEBCQASAQgACgEBAAoBBgAIAQkACwEPABUBBgAIAQkACwEPABUBBgAIAQkAAgEBAAUBAQACAQ8AFQEGAAgBCQALAR4ABgEGAAgBCQALAR4ABgEGAAgBCQAFAQEABQEeAAYBBgAIAQkACwEeABABAgACAQkACwEeABABAgACAQkACwEeABQBCQACAQEABQEBAAIBOwALATsACwE7AAsBMgAUATIAGgEsAB4BIgAkASIAJAEiAA4BBAASASIADQEGABEBIgAMAQgAEAEiAAwBCAAQASIACAEXAAUBIgAIARcABQEgAAoBFwAFARQAFgEXAAYBAQADAQ8AEgEbAAoBDgATARsACgEOABMBGwAKAQ4ABgEBAAYBIQAKAQ4ADQEhAAUBEwANASEABQETAA0BIgAEARMADQEhAAUBEwADAQUABQELAAQBEwAEARMAAwEFAAUBCwAHARAABAESAAQBBgAEAQsAAgECAAcBDAAEAQ4AAgECAAQBBgAEAQsAAgECAA4BBAAEAQwAAQECAAgBBgAEAQsACAECAAgBBAAEAQwAAQECAAgBBgAEAQYADQECAAYBFgALAQYABAEDABgBFgAMAQUAAwEEAAwBAgAKARYADQEEAAMBBAAFAQUAAgECAAYBAgACARYAAQEDAAUBAgACAQQABAEDAAUBBQAKAQIAAgEWAAEBCgACAQQADAEFAAUBAgAHARYAAQELABEBBQAFAQIABwEWAAEBCwARAQUADAEYAAEBCwARAQUADAEYAAEBCwAKAQYAAQEJAAgBFQAEAQsACgEGAAEBCQAIARUABAELAAoBBgABAQkACAEkAAoBBgABAQkACAEkAAYBCgABAQkACAElAAUBCgABAQkACAElAAUBFAAIAQgAAQEcAAUBFAAJAQMACAEBAAMBFQAGARMAGAEIAAEBDAAGARMAGAEIABMBBQAmAQMAGAEFACUBBgAWAQUAJQEHABUBBQAmAQYAFAEIACQBBQACAQMAAgEDAAIBAwAGAQwACAEEAAIBFwAVAQIAAQEKAAYBBgABARoACAECAAYBAQAEAQsAAQECAAEBIwADAQMAAQECAAEBAwAEAQ4AAQECAAEBJAAFAQQABgEPAAEBAgABASQAAQECAAIBBAAFATwAAQEDAAYBMAA=","fire":[],"ports":[[91,30,12,8,14],[91,58,12,44,14],[129,60,72,34,89],[93,69,45,1,46],[25,0,18,28,26]],"doorInfo":[{"cells":[[30,12,8,14,8]],"branch":""},{"cells":[[58,12,44,14,8]],"branch":""},{"cells":[[60,72,34,89,8]],"branch":""},{"cells":[[69,43,1,46,6],[69,44,1,46,6],[69,45,1,46,6],[69,46,1,46,6],[69,47,1,46,6]],"branch":""},{"cells":[[0,14,28,26,4],[0,15,28,26,4],[0,16,28,26,4],[0,17,28,26,4],[0,18,28,26,4],[0,19,28,26,4],[0,20,28,26,4],[0,21,28,26,4]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[5766,15]],"/wD/AP8AaQABARsAAQEpAAIBEwAFAQEABAEJAAMBGAAIAQsAAgEDAAUBAQAHAQYABQEWAAgBCQAVAQUABQEHAAkBBgAEAQMAAQEJABIBCAAVAQYABAEDAAEBCQASAQgACgEBAAoBBgAIAQkACwEPABUBBgAIAQkACwEPABUBBgAIAQkAAgEBAAUBAQACAQ8AFQEGAAgBCQALAR4ABgEGAAgBCQALAR4ABgEGAAgBCQAFAQEABQEeAAYBBgAIAQkACwEeABABAgACAQkACwEeABABAgACAQkACwEeABQBCQACAQEABQEBAAIBOwALATsACwE7AAsBMgAUATIAGgEsAB4BIgAkASIAJAEiAA4BBAASASIADQEGABEBIgAMAQgAEAEiAAwBCAAQASIACAEXAAUBIgAIARcABQEgAAoBFwAFARQAFgEXAAYBAQADAQ8AEgEbAAoBDgATARsACgEOABMBGwAKAQ4ABgEBAAYBIQAKAQ4ADQEhAAUBEwANASEABQETAA0BIgAEARMADQEhAAUBEwADAQUABQELAAQBEwAEARMAAwEFAAUBCwAHARAABAESAAQBBgAEAQsAAgECAAcBDAAEAQ4AAgECAAQBBgAEAQsAAgECAA4BBAAEAQwAAQECAAgBBgAEAQsACAECAAgBBAAEAQwAAQECAAgBBgAEAQYADQECAAYBFgALAQYABAEDABgBFgAMAQUAAwEEAAwBAgAKARYADQEEAAMBBAAFAQUAAgECAAYBAgACARYAAQEDAAUBAgACAQQABAEDAAUBBQAKAQIAAgEWAAEBCgACAQQADAEFAAUBAgAHARYAAQELABEBBQAFAQIABwEWAAEBCwARAQUADAEYAAEBCwARAQUADAEYAAEBCwAKAQYAAQEJAAgBFQAEAQsACgEGAAEBCQAIARUABAELAAoBBgABAQkACAEkAAoBBgABAQkACAEkAAYBCgABAQkACAElAAUBCgABAQkACAElAAUBFAAIAQgAAQEcAAUBFAAJAQMACAEBAAMBFQAGARMAGAEIAAEBDAAGARMAGAEIABMBBQAmAQMAGAEFACUBBgAWAQUAJQEHABUBBQAmAQYAFAEIACQBBQACAQMAAgEDAAIBAwAGAQwACAEEAAIBFwAVAQ0ABgEGAAEBGgAIAQIABgEBAAQBCwABAQIAAQEjAAMBAwABAQIAAQEDAAQBDgABAQIAAQEkAAUBBAAGAQ8AAQECAAEBJAABAQIAAgEEAAUBPAABAQMABgEwAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[967,968],[1007,1010],[1104,1107],[1261,1269],[1339,1350],[1770,1777],[2275,2300],[2370,2374],[2409,2415],[2967,2969],[3035,3037],[3074,3075],[3145,3148],[4160,4171],[4295,4296],[4311,4319],[4366,4370],[4389,4391],[5161,5162],[5166,5170],[5232,5236],[940,1010],[967,1107],[1007,1777],[1104,2294],[1269,1339],[1350,1770],[2275,2415],[2300,2370],[2374,3074],[2409,2969],[2967,3037],[3035,4295],[3075,3145],[3148,3218],[4160,4370],[4171,4311],[4296,4366],[4319,4389],[4391,5161],[5162,5232],[5166,5236]],"seams":[],"caps":[[870,940],[898,968],[1260,1261],[3219,3218],[5100,5170]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,870,940],[1,898,968],[2,5100,5170],[3,3219,3218],[4,1260,1261]],"arrivals":[[940,940],[968,968],[1261,1261],[3218,3218],[5170,5170]],"gates":[]}]}},
"87": {"n":"十字路口 · 第一处","w":30,"h":30,"g":"DQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQCDwEAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAQABDwEAAQIZAAEEAwABAhkAAQQDAAECDAAODwMAGw8DAA0PBAABDwcAAQ8IAAEPAwABDykAAQ8WAA0IAQwDAAEKDAgNAAEEAwABAhkAAQQBAAEPAQABAhkAAQQDAAECGQABBAMAAQIZAAEEAQ8CAAECGQABBAMAAQIZAAEEAwABAhkAAQQCAAEPAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAgwA","v":"DgADARsAAwEbAAMBGwADARsAAwEdAAEBGwADARsAAwEbAAMBGwABAQEAAQEbAAMBGwADARsAAwEbAAMBDQAEAQEABwEBAAgBAQADAQEAKQEBABYBDgADARsAAwEbAAEBAQABARsAAwEbAAMBHAACARsAAwEbAAMBGwACARwAAwEbAAMBGwADARsAAwENAA==","fire":[],"ports":[[71,15,29,4,1],[88,0,15,28,15]],"doorInfo":[{"cells":[[14,29,4,1,2],[15,29,4,1,2],[16,29,4,1,2]],"branch":""},{"cells":[[0,14,28,15,4],[0,15,28,15,4],[0,16,28,15,4]],"branch":""}],"falls":[],"tone":[50,50,0,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[451,464],[614,615],[464,614],[615,855]],"seams":[],"caps":[[450,451],[885,855]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,885,855],[1,450,451]],"arrivals":[[451,451],[855,855]],"gates":[]}]}},
"88": {"n":"十字路口 · 第二处","w":30,"h":30,"g":"DQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAEPAgABAhkAAQQCAAEPAQIZAAEEAgABDwECGQABBAMAAQIZAAEEAwABAhkAAQQCAAEPAQIMAA4PAwAbDwMADQ8JAAEPCQACDwEAAQ8qAAIPEwACDwIADQgBDAMAAQoMCA0AAQQDAAECGQABBAEPAgABAhkAAQQBDwIAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAEPAgABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAgwA","v":"DgADARsAAwEbAAMBGwADARsAAwEbAAMBHAACARsAAgEcAAIBHAADARsAAwEbAAIBHAADARsAAwENAAkBAQAJAQIAAQEBACoBAgATAQIAAgEOAAMBGwADARwAAgEcAAIBGwADARsAAwEbAAMBGwADARsAAwEcAAIBGwADARsAAwEbAAMBDQA=","fire":[],"ports":[[87,29,15,1,15],[89,15,29,15,1]],"doorInfo":[{"cells":[[29,14,1,15,6],[29,15,1,15,6],[29,16,1,15,6]],"branch":""},{"cells":[[14,29,15,1,2],[15,29,15,1,2],[16,29,15,1,2]],"branch":""}],"falls":[],"tone":[50,50,0,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[465,478],[465,855]],"seams":[],"caps":[[479,478],[885,855]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,479,478],[1,885,855]],"arrivals":[[478,478],[855,855]],"gates":[]}]}},
"89": {"n":"十字路口 · 第三处","w":30,"h":30,"g":"DQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAIPAQABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQCAAEPAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAQ8CAAECDAAODwIAHA8DAA0PAwACDwYAAQ8KAAEPAwACDygAAg8IAAIPCgANCAEMAwABCgwIDQABBAMAAQIZAAEEAQABDwEAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAQACDwECGQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAIPAQABAhkAAQQDAAECGQABBAMAAQIMAA==","v":"DgADARsAAwEbAAMBHQABARsAAwEbAAMBGwADARsAAgEcAAMBGwADARsAAwEcAAIBGwACARwAAwENAAMBAgAGAQEACgEBAAMBAgAoAQIACAECAAoBDgADARsAAwEbAAEBAQABARsAAwEbAAMBGwADARsAAQEdAAMBGwADARsAAwEdAAEBGwADARsAAwENAA==","fire":[],"ports":[[88,15,0,15,28],[90,29,15,1,15]],"doorInfo":[{"cells":[[14,0,15,28,8],[15,0,15,28,8],[16,0,15,28,8]],"branch":""},{"cells":[[29,14,1,15,6],[29,15,1,15,6],[29,16,1,15,6]],"branch":""}],"falls":[],"tone":[50,50,0,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[45,46],[135,136],[405,406],[436,441],[471,478],[46,136],[135,405],[406,436],[441,471]],"seams":[],"caps":[[15,45],[479,478]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,15,45],[1,479,478]],"arrivals":[[45,45],[478,478]],"gates":[]}]}},
"90": {"n":"十字路口 · 第四处","w":30,"h":30,"g":"DQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAMAAQIZAAEEAgABDwECGQABBAMAAQIZAAEEAQABDwEAAQIZAAEEAQABDwEAAQIZAAEEAwABAgwADg8DABsPAwANDwoAAQ8HAAIPAQABDwEAAg8qAAEPEgABDwMADQgBDAMAAQoMCA0AAQQDAAECGQABBAEAAQ8BAAECGQABBAMAAQIZAAEEAwABAhkAAQQDAAECGQABBAIAAQ8BAhkAAQQDAAECGQABBAMAAQIZAAEEAwABAhkAAQQBDwIAAQIZAAEEAwABAhkAAQQDAAECDAA=","v":"DgADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAgEcAAMBGwABAQEAAQEbAAEBAQABARsAAwEbAAMBGwADAQ0ACgEBAAcBAgABAQEAAQECACoBAQASAQEAAwEOAAMBGwADARsAAQEBAAEBGwADARsAAwEbAAMBGwACARwAAwEbAAMBGwADARwAAgEbAAMBGwADAQ0A","fire":[],"ports":[[89,0,15,28,15],[74,15,0,12,28]],"doorInfo":[{"cells":[[0,14,28,15,4],[0,15,28,15,4],[0,16,28,15,4]],"branch":""},{"cells":[[14,0,12,28,8],[15,0,12,28,8],[16,0,12,28,8]],"branch":""}],"falls":[],"tone":[50,50,0,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[44,45],[431,434],[451,461],[44,434],[431,461]],"seams":[],"caps":[[15,45],[450,451]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,450,451],[1,15,45]],"arrivals":[[451,451]],"gates":[]}]}},
"91": {"n":"鱼市场 · 北侧房间","w":55,"h":20,"g":"3AA3CAEENQ8BAgEECg8BACoPAQIBBAoPAQACDwEAAQ8BAAMPAQAhDwECAQQHDxAABw8CAAwPAQAIDwECAQQEDwEAAQ8CAAIPAQACDwMAAw8BAAMPBQAMDwQAAQ8HAAEPAQIBBAEPMwABDwECAQQBDzMAAQ8BAgEENAABDwECAQQDDzEAAQ8BAgEABggBDAEAAQohCAEMAQABCggICAABBgEAAQYhAAEGAQABBhAAAQIBCAEEIQABAgEIAQSuAA==","v":"/wBWAAEBNgABAQIAAQEBAAEBAwABASoAEAEkAAEBAQACAQIAAQECAAMBAwABAQMABQEMAAQBAQAHAQQAMwEEADMBAwA0AQYAMQEKAAEBIwABARIAAQEjAAEB5gA=","fire":[[8,8]],"ports":[[86,8,15,30,13],[86,44,15,58,13],[92,11,6,7,18]],"doorInfo":[{"cells":[[8,15,30,13,2]],"branch":""},{"cells":[[44,15,58,13,2]],"branch":""},{"cells":[[11,6,7,18,8]],"branch":""}],"falls":[],"guideSites":[[13,8,"兔骑士巴纳伊","91/20","到鱼市场北侧的篝火房推进第二次对话。"],[5,9,"小红帽","91/22","进鱼市场北侧的篝火房。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[449,460],[555,561],[570,594],[396,561],[460,570],[500,555],[558,778],[594,814]],"seams":[],"caps":[[341,396],[448,449],[833,778],[869,814]],"jumps":[],"fires":[[448,449]],"sites":[[453,453],[500,500]],"destinations":[[0,833,778],[1,869,814],[2,341,396]],"arrivals":[[396,396],[778,778],[814,814]],"gates":[]}]}},
"92": {"n":"冷冻室","w":40,"h":20,"g":"9gABCgsIAQwbAAEGCw8BAg8IAQwLAAEGGw8BBgsAAQYCDwEAAQ8BAAEPAQABDwEAAQ8BABAPAQYLAAEGGgABDwEGCwABBhsAAQYLAAEGAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEKDAgBDAIAAQYLAAEGCwABBgwAAQYCAAEGCwABBgsAAQYMAAEGAgABBgsAAQYBAAEPAQABDwEAAQ8BAAEPAQABDwEAAQYMAAEGAgABBgsAAQYBAAEKCQgBBAwAAQYCAAEGCwABBgEAAQYWAAEGAgABBgsAAQYBAAEGFgABAgIIAQQLAAEGAQABBh8A","v":"/wByAAEBAQABAQEAAQEBAAEBAQABAR0AGgEOABsBDQABAQEAAQEBAAEBAQABAQEAAQEBAAEBDgACAQ0ACwEOAAIBDQALAQ4AAgENAAEBAQABAQEAAQEBAAEBAQABAQEAAQEOAAIBDQABARgAAgENAAEBGAACAQ0AAQEnAAEBIAA=","fire":[],"ports":[[91,7,19,11,7],[30,33,17,5,7]],"doorInfo":[{"cells":[[7,19,11,7,2]],"branch":""},{"cells":[[32,17,5,7,2],[33,17,5,7,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[447,472],[672,673],[447,727],[472,672]],"seams":[],"caps":[[713,673],[767,727]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,767,727],[1,713,673]],"arrivals":[[672,672],[727,727]],"gates":[]}]}},
"93": {"n":"比林斯门港口","w":45,"h":55,"g":"BA8GAAQPAwANDwIAEg8EAAYPAgANDwIADQ8EAAIPAgACDwQAAg8BAA0PAgANDwUABA8GAA8PAgANDwYAAg8IAA4PAgARDwEACQ8BAAQPBgACDwsAGA8VAAcPBAABDwEAAg8CAAEPAwABDwEAAQ8EAAMPDgALDwIACA8CAAEPBAADDwkAAw8CAAsPAQAEDwEABA8BAAIPEAADDwIACw8CAAIPAQAGDwEAAQ8OAAMPBAALDwEABA8BAAQPAQACDw4AAw8EAAsPAgACDwEABQ8CAAEPFQAHDwUABQ8CAAUPFQAHDwEAAQ8BAAEPAgACDwEAAQ8BAAMPAgABDxUABw8BAAIPAgAEDwIAAw8BAAIPFQAYDxUABw8BAAIPAwACDwMAAg8BAAEPAQABDxUABw8BAAIPAgAEDwIAAg8CAAIPFQAIDwUAAg8CAAEPBQABDxUABw8BAAEPAgACDwEAAQ8DAAEPAgACDwIAAw8RAA0PAQAJDwIAAw8RAA0PAgAIDxYADQ8CAAgPAQABDwEAAw8QAA0PAgAIDwEABQ8LAAQPAQANDwIACA8BAAIPDgAEDwEADQ8CAAgPAgABDw4ABA8BACIPAQAsDwEALA8BACwPAQAsDwEAFg8BAAEPAgASDwEAFg8FABEPAQAWDwIAFA8BABYPAgAMDw4AEQ8CAAwPDgARDwIADA8OABEPAgAMDwMABw8EABEPAgAMDwMABw8EABEPAgALDwQABw8EABEPAgALDwQABw8EABEPAgALDwQABw8KAAsPAgALDwQAAw8BAAMPDgACDysAAg8gAA0PIAANDyAADQ8gAP8PHA8=","v":"HgACASsAAgErAAIBKwACASsAAgEgAAYBAgALARgAFQEYAAQBAwAOARgABAEDAAkBAwACARgAEAEDAAIBGAAOAQMABAEYAA4BAwAEARgAFQEYABUBGAAVARgAFQEYABUBGAAVARgAFQEYABUBFwACAQMAEQEXAAIBAwARARcAFgEXAAEBAQABAQMAEAEXAAEBBQALAQQAAQEXAAEBAgAOAQQAAQEXAAIBAQAOAQQAAQEiAAEBLAABASwAAQEsAAEBLAABARYAAQEBAAIBEgABARYABQERAAEBFgACARQAAQEWAAIBDAAOAREAAgEMAA4BEQACAQwADgERAAIBDAADAQcABAERAAIBDAADAQcABAERAAIBCwAEAQcABAERAAIBCwAEAQcABAERAAIBCwAEAQcACgELAAIBCwAEAQMAAQEDAA4BAgArAQIAIAENACABDQAgAQ0AIAH/ABwA","fire":[],"ports":[[86,0,46,68,45],[94,25,43,10,18],[26,31,0,15,68],[201,31,0,15,68]],"doorInfo":[{"cells":[[0,44,68,45,4],[0,45,68,45,4],[0,46,68,45,4],[0,47,68,45,4],[0,48,68,45,4]],"branch":""},{"cells":[[25,43,10,18,8]],"branch":""},{"cells":[[30,0,15,68,8],[31,0,15,68,8]],"branch":"海边未浸水"},{"cells":[[30,0,15,68,8],[31,0,15,68,8]],"branch":"海边已浸水"}],"falls":[],"tone":[-14,-14,-14,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[246,15],[1071,15],[1976,15]],"HgACASsAAgErAAIBKwACASsAAgEgAAIBAQADAQIACwEYABUBGAAEAQMADgEYAAQBAwAJAQMAAgEYABABAwACARgADgEDAAQBGAAOAQMABAEYABUBGAAVARgAFQEYABUBGAAVARgAFQEYABUBGAAVARcAAgEDABEBFwACAQMAEQEXABYBFwABAQEAAQEDAA4BAQABARcAAQEFAAsBBAABARcAAQECAA4BBAABARcAAgEBAA4BBAABASIAAQEsAAEBLAABASwAAQEsAAEBFgABAQEAAgESAAEBFgAFAREAAQEWAAIBFAABARYAAgEMAA4BEQACAQwADgERAAIBDAAOAREAAgEMAAMBBwAEAREAAgEMAAMBBwAEAREAAgELAAQBBwAEAREAAgELAAQBBwAEAREAAgELAAQBBwAKAQsAAgELAAQBAwABAQMADAEBAAEBAgArAQIAIAENACABDQAgAQ0AIAH/ABwA"]},"inlets":[{"points":[[30,1]],"sources":[[26,15,69],[201,15,69]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[75,76],[253,255],[837,838],[1596,1602],[1981,2005],[75,255],[253,838],[837,1602],[1596,2001],[1981,2071]],"seams":[],"caps":[[31,76],[1960,2005],[2070,2071]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2070,2071],[1,1960,2005],[2,31,76],[3,31,76]],"arrivals":[[75,75],[2005,2005],[2071,2071]],"gates":[1287]}]},"gateNotes":[[27,28,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"94": {"n":"仓库","w":20,"h":20,"g":"fQABCgkIAQwJAAEGCQ8BBgkAAQYJDwEGCQABBgkPAQYJAAEGAw8EAAIPAQYJAAEGAg8FAAIPAQYJAAEGAg8GAAEPAQYJAAEGCAABDwEGCQABBgEPCAABBgkAAQYCDwYAAQ8BBgkAAQIDCAEMAQABCgMIAQQNAAEGAQABBhEAAQYBAAEGEQABBgEAAQYIAA==","v":"0QAEAQ8ABQEPAAYBDAAIAQ0ACAENAAYBEAABARMAAQETAAEBEwABAQkA","fire":[],"ports":[[93,10,19,25,44]],"doorInfo":[{"cells":[[10,19,25,44,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[390,370]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,390,370]],"arrivals":[[370,370]],"gates":[]}]}},
"95": {"n":"屠宰场 · 篝火房","w":50,"h":32,"g":"Ag8BBgIAAQYuDwEGAgABBi4PAQYCAAEGLg8BBgIAAQYuDwEGAgABBiAPAQoFCAEMBw8BBgIAAQYgDwEGBQ8BBgcPAQYCAAEGIA8BBgUPAQYHDwECAQwBAAECEAgBDA8PAQYFAAEGBw8BBgEPAQAFDwEACw8BBg8PAQYDAAIPAQYHDwEGAQ8BAAUPAQALDwEGDw8BBgUAAQYHDwEGAgACDwIAAQ8DAAIPAgACDwEAAQ8BAAEGDw8BBgUAAQYHDwEGAQ8SAAEGDw8BAgIIAQwBAAEKAQQHDwEGAQ8CAAIPAwADDwIAAg8EAAEGEg8BBgEAAQYIDwEGCAACDwMAAg8CAAIPAQYSDwECAQgBBAgPAQYBDxAAAQ8BAAEGHQ8BBgEPAgACDw0AAQ8BBh0PAQYCDwMAAQ8MAAEPAQYCDwEKAwgBDBYPAQIJCAEMAQABCgcIAQQCDwEGAQIBAAEEAQYgDwEGAQABDwEGCQ8BBgECAQABBAEGIA8BBgEAAQ8BBgkPAQYBAgEAAQQBBiAPAQYCAAEGCQ8BBgECAQABBAEGIA8BBgIAAQYJDwEGAQIBAAEEAQYWDwEKCQgBBAIAAQIJCAEEAQIBAAEEAQIKCAEMCw8BBgoPAgALDwECAQABBAcPAgACDwEGCw8BBgoPAgALDwECAQABBAcPAgACDwEGCw8BBiUAAQYLDwEGJQABBgsPAQIlCAEE0Q8=","v":"AgAEAS4ABAEuAAQBLgAEAS4ABAEuAAQBLgAEAS4AFQEQAAUBCAABAQEAAQEFAAEBCwABARAAAwEKAAEBAQABAQUAAQELAAEBEAAFAQgAAwECAAIBAQADAQIAAgECAAEBAQACARAABQEIAAEBAQATARMAAQEJAAEBAQACAQIAAwEDAAIBAgAFARMAAQEJAAkBAgADAQIAAgECAAEBHQABAQEAEAECAAEBHQABAQEAAgECAA0BAQABAR0AAQECAAMBAQAMAQEAAQECAAUBFgAVAQIABQEgAAIBAQABAQkABQEgAAIBAQABAQkABQEgAAQBCQAFASAABAEJAAUBFgAnAQsAAQEKAAIBCwADAQcAAgECAAEBCwABAQoAAgELAAMBBwACAQIAAQELACcBCwAnAQsAJwHRAA==","fire":[[9,12]],"ports":[[30,4,0,36,28],[105,37,24,16,32],[103,27,17,27,28],[95,10,9,42,11],[95,42,12,10,10]],"doorInfo":[{"cells":[[3,0,36,28,8],[4,0,36,28,8]],"branch":""},{"cells":[[36,24,16,32,8],[37,24,16,32,8]],"branch":""},{"cells":[[26,17,27,28,8],[27,17,27,28,8],[28,17,27,28,8]],"branch":""},{"cells":[[10,9,42,11,8]],"branch":""},{"cells":[[42,12,10,10,2]],"branch":""}],"falls":[],"portRules":{"95/10/9":["low","篝火右上的侧门"],"95/42/12":[null,"离开侧室"]},"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[390,15]],"AgAEAS4ABAEuAAQBLgAEAS4ABAEuAAQBLgAEAS4AFQEQAAEBAQADAQgAAQEBAAEBBQABAQsAAQEQAAMBCgABAQEAAQEFAAEBCwABARAABQEIAAMBAgACAQEAAwECAAIBAgABAQEAAgEQAAUBCAABAQEAEwETAAEBCQABAQEAAgECAAMBAwACAQIABQETAAEBCQAJAQIAAwECAAIBAgABAR0AAQEBABABAgABAR0AAQEBAAIBAgANAQEAAQEdAAEBAgADAQEADAEBAAEBAgAFARYAFQECAAUBIAACAQEAAQEJAAUBIAACAQEAAQEJAAUBIAAEAQkABQEgAAQBCQAFARYAJwELAAEBCgACAQsAAwEHAAIBAgABAQsAAQEKAAIBCwADAQcAAgECAAEBCwAnAQsAJwELACcB0QA="]},"guideSites":[[8,10,"小红帽","95/35","在篝火房里交谈。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[53,54],[554,560],[710,713],[926,927],[1013,1014],[1264,1287],[54,554],[508,558],[510,710],[713,1013],[926,1276],[1014,1264]],"seams":[],"caps":[[4,54],[460,510],[609,559],[642,592],[877,927],[1237,1287]],"jumps":[],"fires":[[609,559]],"sites":[[508,508]],"destinations":[[0,4,54],[1,1237,1287],[2,877,927],[3,460,510],[4,642,592]],"arrivals":[[53,53],[54,54],[510,510],[592,592],[927,927],[1286,1286]],"gates":[454]},{"lines":[[53,54],[554,560],[710,713],[926,927],[1013,1014],[1264,1287],[54,554],[508,558],[510,710],[713,1013],[926,1276],[1014,1264]],"seams":[],"caps":[[4,54],[609,559],[642,592],[877,927],[1237,1287]],"jumps":[],"fires":[[609,559]],"sites":[[508,508]],"destinations":[[0,4,54],[1,1237,1287],[2,877,927],[4,642,592]],"arrivals":[[53,53],[54,54],[510,510],[592,592],[927,927],[1286,1286]],"gates":[454]}]},"gateNotes":[[4,9,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"]]},
"96": {"n":"屠宰场 · 西侧支室","w":55,"h":40,"g":"/w//D/8PPA8mABEPJgARDyYA/w//D/8Pdw8BADYPAQA2DwEANg8BADYPAQA2DwEANg8BAAwP","v":"/wD/AP8APAAmAREAJgERACYB/wD/AP8AdwABATYAAQE2AAEBNgABATYAAQE2AAEBNgABAQwA","fire":[],"ports":[[102,0,16,33,20],[102,42,39,8,1]],"doorInfo":[{"cells":[[0,15,33,20,4],[0,16,33,20,4],[0,17,33,20,4]],"branch":""},{"cells":[[42,39,8,1,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[880,881],[2187,2132]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,880,881],[1,2187,2132]],"arrivals":[[881,881],[2132,2132]],"gates":[]}]}},
"100": {"n":"回想房间","w":41,"h":70,"g":"1A8BChkIAQwODwEGGQ8BBg4PAQYZDwEGDg8BBgwPAQAMDwEGDg8BBhkAAQYPDxkADw8bAA8PGQAPDwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYPDxkADw8bAA8PGQAPDwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwEGGQABBg4PAQYZAAEGDg8BBhkAAQYODwECGQgBBP8PUA8=","v":"/wBdAAEBHAAZARAAGQEPABsBDwAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZARAAGQEPABsBDwAZARAAGQEQABkBEAAZARAAGQEQABkBEAAZAf8AegA=","fire":[],"ports":[[101,20,8,31,36],[100,7,11,7,53],[100,7,53,7,11],[100,33,11,33,53],[100,33,53,33,11]],"doorInfo":[{"cells":[[20,8,31,36,6]],"branch":""},{"cells":[[7,11,7,53,6]],"branch":""},{"cells":[[7,53,7,11,6]],"branch":""},{"cells":[[33,11,33,53,4]],"branch":""},{"cells":[[33,53,33,11,4]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[377,391],[432,442],[2181,2205],[377,2181],[391,432],[442,2205]],"seams":[],"caps":[[348,389],[458,459],[484,483],[2180,2181],[2206,2205]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,348,389],[1,458,459],[2,2180,2181],[3,484,483],[4,2206,2205]],"arrivals":[[389,389],[458,459],[484,483],[2180,2181],[2206,2205]],"gates":[]}]}},
"101": {"n":"图书室之梦","w":44,"h":50,"g":"Cg8BAhYAAQQUDwECFgABBBQPAQIWAAEEFA8BAhYAAQQUDwECFgABBBQPAQIWAAEEFA8BAhYAAQQUDwEGAw8BAA0PAQAEDwEGFA8BBhYPAQYUDwEGCQ8BAAEPAQAKDwEGFA8BBhYPAQYUDwEGCg8BAAsPAQYUDwEGFgABBhQPAQYWAAEGFA8BBhYAAQYUDwEGAg8DAAwPAwACDwEGFA8BBgIPAwAMDwMAAg8BBhQPAQYBAAEPAwAMDwMAAg8BBhQPAQYWAAEGFA8BBhYAAQYUDwECBQgBDAoAAQoFCAEEFA8BBgYPCgAGDwEGFA8BBgYPCQAHDwEGFA8BBgIAAg8CAAEPCAADDwIAAg8BBhQPAQYEAAIPBAACDwYAAg8CAAEGFA8BBgIPCAACDwoAAQYUDwECBQgBDAQAAg8EAAEKBQgBBBQPAQYGDwQAAg8EAAYPAQYUDwEGBg8EAAIPBAAGDwEGFA8BBgQPDQAFDwEGFA8BBhYAAQYUDwEGAg8SAAIPAQYUDwECBQgBDAoAAQoFCAEEFA8BBgYPCgAGDwEGFA8BBgYPCgAGDwEGFA8BBgYPCgAEDwEAAQ8BBhQPAQYBDxQAAQ8BBhQPAQYCDwcAAg8KAAEPAQYUDwECAwgBDAEAAQoQCAEEGA8BBgEAAQYpDwEGAQABBikPAQYBAAEGKQ8BAgEIAQT/D1AP","v":"/wD6AAEBIQAWARYAFgEWABYBGAADAQwAAwEaAAMBDAADARgAAQEBAAMBDAADARgAFgEWABYBHAAKASIACgEiAAkBHQACAQUACAEdAAQBAgAEAQIABgECAAIBGAAIAQIACgEcAAQBAgAEASIABAECAAQBIgAEAQIABAEgAA0BGwAWARgAEgEeAAoBIgAKASIACgEiAAoBBAABARgAFAEZAAcBAgAKARsAAQErAAEBKwABASsAAQH/AH0A","fire":[[21,20]],"ports":[[48,21,11,14,178],[152,15,41,6,7],[100,32,36,20,9]],"doorInfo":[{"cells":[[21,11,14,178,0]],"branch":"","condition":"进行度达 10 后与门前的诺登交谈，通关后关闭"},{"cells":[[15,41,6,7,2]],"branch":""},{"cells":[[32,36,20,9,2]],"branch":""}],"falls":[],"guideSites":[[11,17,"开始新的命运","101/11","达成可开启新周目的结局后调查水晶。保留开场剧情，选三位爱丽丝时按取消，再选「爱丽丝·利德尔」。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[543,549],[803,813],[1073,1074],[1599,1615],[543,807],[759,803],[810,1074],[813,857],[1073,1601],[1599,1775]],"seams":[],"caps":[[505,549],[901,857],[1616,1615],[1819,1775]],"jumps":[],"fires":[[901,857]],"sites":[[759,759]],"destinations":[[0,505,549],[1,1819,1775],[2,1616,1615]],"arrivals":[[549,549],[1615,1615],[1775,1775]],"gates":[]}]}},
"102": {"n":"屠宰场 · 岔路间","w":35,"h":40,"g":"Bw8BBgEAAQYgDwEGAQABBiAPAQYBAAEGIA8BBgEAAQYPDwEKBggBDAkPAQYBAAEGDw8BBgIABA8BBgkPAQYBAAEGDw8BBgYPAQYJDwEGAQABBg8PAQYDAAMPAQYGDwEKAggBBAEAAQIPCAEEBgABBgYPAQYCAAEPAQAKDwEAAQ8CAAMPBQABDwEGBg8BBgMPAQAKDwEABw8BAAEPAQoCCAEEBg8BBgEPFwABBgkPAQYYAAEGCQ8BBgMAAQoQCAEMAwABBgkPAQYDAAECEQABDAIAAQYJDwEGAwABAhAAAQQBDwIAAQYJDwEGAwABAhAAAQQBDwIAAQYFDwQIAQQDAAECEAABBAMAAQIFCAUPAwABAhAAAQQDAAsPAwABAhAAAQQDAAYPCAABAhAAAQQRAAECEAABBAkABAgBDAMAAQIGAAEEAQIBAAEEAQIFAAEECQAEDwEGAwABAgYAAQQBAgEAAQQBAgUAAQQDAAEKBQgEDwEGAwABAgYAAQQBAgIAAQIFAAEEAwABBgkPAQYDAAMPAQIBAAEEAg8BAgIABw8DAAEGCQ8BBgMAAw8BAgEAAQQCDwMABw8DAAEGCQ8BBgMAAw8BAgEAAQQCDwMABw8DAAEGCQ8BBgMAAw8BAgEAAQQBDw4AAQYJDwEGBgABAgEAAQQBDw4AAQYJDwEGBgABAgEAAQQCDwQAAQoDCAEMBAABAgIIAQwFDwEKAQQDAAEPAQoBCAMABggBBAMPAQYEAAMPAQYFDwEGAQ8EAAEPAQYNDwEGAg8BAAQPAQYFDwEGBA8BAAEPAQYNDwEGBwABBgUPAQYBDwQAAQ8BBg0PAQYBDwYAAQYFDwEGAQACDwMAAQYNDwEGAQ8GAAEGBQ8BBgEPAwACDwEGDQ8BBgYAAQ8BBgUPAQIGCAEEDQ8BAgcIAQRrDw==","v":"CAACASEAAgEhAAIBIQACAQ8ACAEKAAIBDwADAQQAAQEKAAIBDwABAQYAAQEKAAIBDwAEAQMAAQEKABkBCgABAQoAAQEBAAIBAwAFAQEAAQEKAAEBCgABAQcAAQEBAAQBCAAYAQoAGQEKABkBCgAZAQoAFQEBAAMBCgAVAQEAAwEKAB4BBQAYAQsAGAEGAGkBBAAfAQQAGgEJAAQBAwADAQIAAwEHAAQBCQAEAQMAAwECAAMBBwAEAQkABAEDAAMBAgADAQcABAEJAAQBAwADAQEADwEJAAoBAQAPAQkACgECABEBBQAFAQEADAEDAAUBAwABAQUAAQEBAAQBAQABAQ0AAQECAAEBBAABAQUAAQEEAAEBAQABAQ0ACQEFAAEBAQAEAQEAAQENAAEBAQAHAQUAAQEDAAQBDQABAQEABwEFAAEBAQADAQIAAQENAAcBAQABAQUACAENAAkBawA=","fire":[],"ports":[[103,17,21,68,28],[30,0,20,68,14],[96,8,0,42,38],[96,34,20,1,16],[106,19,9,12,21]],"doorInfo":[{"cells":[[16,21,68,28,8],[17,21,68,28,8],[18,21,68,28,8]],"branch":""},{"cells":[[0,19,68,14,4],[0,20,68,14,4]],"branch":""},{"cells":[[8,0,42,38,8]],"branch":""},{"cells":[[34,19,1,16,6],[34,20,1,16,6],[34,21,1,16,6]],"branch":""},{"cells":[[19,9,12,21,8]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1151,15]],"CAACASEAAgEhAAIBIQACAQ8ACAEKAAIBDwADAQQAAQEKAAIBDwABAQYAAQEKAAIBDwAEAQMAAQEKABkBCgABAQoAAQEBAAIBAwAFAQEAAQEKAAEBCgABAQcAAQEBAAQBCAAYAQoAGQEKABkBCgAZAQoAFQEBAAMBCgAVAQEAAwEKAB4BBQAYAQsAGAEGAGkBBAAfAQQAGgEJAAQBAwADAQIAAwEHAAQBCQAEAQMAAwECAAMBBwAEAQkABAEDAAMBAgADAQcABAEJAAQBAwADAQEADwEJAAoBAQAPAQkACgECABEBBQAFAQEADAEDAAUBAwABAQUAAQEBAAQBAQABAQ0AAQECAAEBBAABAQUAAQEEAAEBAQABAQ0ABwEBAAEBBQABAQEABAEBAAEBDQABAQEABwEFAAEBAwAEAQ0AAQEBAAcBBQABAQEAAwECAAEBDQAHAQEAAQEFAAgBDQAJAWsA"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[356,377],[390,391],[666,670],[726,733],[787,788],[963,971],[43,358],[356,391],[377,727],[390,670],[666,701],[726,971],[788,963]],"seams":[],"caps":[[8,43],[334,369],[700,701],[734,733],[752,787]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,752,787],[1,700,701],[2,8,43],[3,734,733],[4,334,369]],"arrivals":[[43,43],[369,369],[666,666],[733,733],[787,787]],"gates":[]}]}},
"103": {"n":"屠宰场 · 篝火东侧通道","w":100,"h":30,"g":"/w//D/8P/w//D/8P/w//D1QPOQArDzkALA8BDgMAAQ4kAAEOAwABDgoALA8BBgECAQABBAEGJA8BBgECAQABBAEGNg8BBgECAQABBAEGJA8BBgECAQABBAEGNg8BBgECAQABBAEGJA8BBgECAQABBAEGNg8BBgECAQABBAEGJA8BBgECAQABBAEGNg8BBgECAQABBAEGJA8BBgECAQABBAEGNg8BBgECAQABBAEGJA8BBgECAQABBAEGHQ8=","v":"/wD/AP8A/wD/AP8A/wD/AFQAOQErADkBLQADAQEAJAEBAAMBAQAKAS0AAwEmAAMBOAADASYAAwE4AAMBJgADATgAAwEmAAMBOAADASYAAwE4AAMBJgADAR4A","fire":[],"ports":[[95,27,29,27,18],[102,68,29,17,22]],"doorInfo":[{"cells":[[26,29,27,18,2],[27,29,27,18,2],[28,29,27,18,2]],"branch":""},{"cells":[[67,29,17,22,2],[68,29,17,22,2],[69,29,17,22,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[2227,2268],[2227,2827],[2268,2868]],"seams":[],"caps":[[2927,2827],[2968,2868]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2927,2827],[1,2968,2868]],"arrivals":[[2827,2827],[2868,2868]],"gates":[]}]}},
"104": {"n":"心脏的庭园 · 支路","w":30,"h":30,"g":"Ww8cAAIPHAACDxwAAg8cAAIPHAACDxwAAg8cAAIPHAACDxwAAg8BAAMPGAACDwMAAg8XAAIPBAACDwUABA8KAAUPCwAEDwkAAg8CAAIPFwACDwMAAg8GAAMPCQADDwcAAg8FAAIPDQACDwYAAg8EAAIPDwACDwUAAg8cAAIPHAACDxwADw8BAB0PAQAcDwMAGw8DABsPAwAbDwMAGw8DAA4P","v":"WwAcAQIAHAECABwBAgAcAQIAHAECABwBAgAcAQIAHAECABwBAgABAQMAGAECAAMBAgAXAQIABAECAAUBBAAKAQUACwEEAAkBAgACAQIAFwECAAMBAgAGAQMACQEDAAcBAgAFAQIADQECAAYBAgAEAQIADwECAAUBAgAcAQIAHAECABwBDwABAR0AAQEcAAMBGwADARsAAwEbAAMBGwADAQ4A","fire":[],"ports":[[35,14,29,57,1]],"doorInfo":[{"cells":[[13,29,57,1,2],[14,29,57,1,2],[15,29,57,1,2]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[884,854]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,884,854]],"arrivals":[[854,854]],"gates":[]}]}},
"105": {"n":"屠宰场 · 出河岸前","w":40,"h":34,"g":"/w8qDwEKAwgBDCMPAQYBAgEAAQQBBiMPAQYBAgEAAQQBBiMPAQYBAgEAAQQBBiMPAQYCAAEEAQYcDwEOAw8BCgIIAQQDAAECCwgBDBAPAQYHDwMAAQ8BAAEPAQADDwEABA8BBhAPAQYHDwECAgADDwEACA8BBhAPAQYFDwcACA8BAAEPAQYQDwEGBQ8KAAIPBQABBhAPAQYKDwwAAQYQDwEGCg8MAAEGEA8BBgoPBQACDwUAAQYQDwEGDA8BAAQPBQABBhAPAQIRCAEMAQABCgIIAQQiDwEGAQABBiUPAQYBAAEGFw8BCg0IAQQBAAEGFw8BBg4PAQABBhcPAQYODwEAAQYXDwEGDwABBhcPAQYCAAEKDAgBBBcPAQYCAAEGJA8BBgIAAQYkDwEGAgABBiQPAQYCAAEGJA8BBgIAAQYWDw==","v":"/wAqAAUBIwAFASMABQEjAAUBIwAFASAAFAEYAAMBAQABAQEAAQEDAAEBBAABARgAAwEDAAEBCAABARYABwEIAAEBAQABARYACgECAAYBGwANARsADQEbAAUBAgAGAR0AAQEEAAYBIwAFASMAAgEmAAIBJgACASYAAgEmAAIBGAAQARgAEAEYAAMBJQADASUAAwElAAMBJQADARYA","fire":[],"ports":[[95,16,33,36,25],[31,19,8,7,15]],"doorInfo":[{"cells":[[15,33,36,25,2],[16,33,36,25,2]],"branch":""},{"cells":[[18,8,7,15,8],[19,8,7,15,8],[20,8,7,15,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[379,380],[620,622],[662,665],[705,709],[1096,1109],[380,620],[622,662],[665,705],[709,1109],[1096,1296]],"seams":[],"caps":[[339,379],[1336,1296]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1336,1296],[1,339,379]],"arrivals":[[379,379],[1296,1296]],"gates":[580,909]}]},"gateNotes":[[29,22,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"106": {"n":"屠宰场 · 岔路侧室","w":25,"h":23,"g":"Bg8BAgEECQ8BAgEEDA8BAgEECQ8BAgEEBg8BAAEPBAABAgEEBAABDwQAAQIBBAQAAQ8HAAECAQQJAAECAQQMAAECAQQJAAECAQQMAAECAQQJAAECAQQGAAEMAQABCgMIAgADCAEMAQABCgMIAgADCAEMAQABCgEEAQABBggPAQYBAAEGCA8BBgEAAQIBBAEAAQYIDwEGAQABBggPAQYBAAECAQABCAEACAgBAAEIAQAICAEAAQgBAAYPAQIBBAkPAQIBBAwPAQIBBAkPAQIBBAYPAQABDwQAAQIBBAQAAQ8EAAECAQQEAAEPBwABAgEACQgBAAEEDAABAgEECQ8BAgEEDAABAgEECQ8BAgEEBgABDAEAAQoDCAEAAQQEAAEPBAABAgEAAwgBDAEAAQoBBAEAAQYEDwEGCQABBgQPAQYBAAECAQQBAAEGBA8BBgkAAQYEDwEGAQABAgEAAQgBAAQIAQQJAAECBAgBAAEIAQAGDwECAQADCAEMAQABCgMIAQABBAwPAQIBBAMPAQYBAAEGAw8BAgEEBg8BAAEPBAABAgEEAwABBgEAAQYDAAECAQQEAAEPAQA=","v":"/wCZAAQBAQAEARAACQEQAAkBEAAJARQAAQEYAAEBGAABAQwA","fire":[],"ports":[[102,12,22,19,10]],"doorInfo":[{"cells":[[12,22,19,10,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[562,537]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,562,537]],"arrivals":[[537,537]],"gates":[]}]}},
"107": {"n":"卡罗尔川 · 北岸","w":60,"h":45,"g":"/w+9DwEAOA8HADUPCAA0DwcANA8JADIPCQAzDwgAMw8GAAEPAQAzDwoAMg8JADMPCAA0DwcANQ8GABIPAQAjDwcANQ8GABIPAQAjDwUANw8GABIPAQAkDwQAOA8FABIPAQAkDwYAEA8BACUPBQABDwEANQ8FAAIPAQAKDwQAJg8XACUPBwAODwEAJg8JAAoPAQABDwEAJg8GADUPCAA0DwUAAQ8BAA4PAQAmDwYANQ8GADUPCAA0DwcANQ8GADUPBgA2DwUANw8EADgPBQA3DwQAKg8=","v":"/wC9AAEBOAAHATUACAE0AAcBNAAJATIACQEzAAgBMwAGAQEAAQEzAAoBMgAJATMACAE0AAcBNQAGATYABwE1AAYBNgAFATcABgE3AAQBOAAFATcABgE2AAUBNwAFAQIAAQEKAAQBJgAXASUABwEOAAEBJgAJAQwAAQEmAAYBNQAIATQABQEBAAEBNQAGATUABgE1AAgBNAAHATUABgE1AAYBNgAFATcABAE4AAUBNwAEASoA","fire":[],"ports":[[31,16,44,50,1],[23,24,7,33,91],[304,39,32,15,44]],"doorInfo":[{"cells":[[14,44,50,1,2],[15,44,50,1,2],[16,44,50,1,2],[17,44,50,1,2]],"branch":""},{"cells":[[24,7,33,91,8]],"branch":""},{"cells":[[39,32,15,44,8]],"branch":"","condition":"达成 G 结局后乘船"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[501,504],[1758,1779],[1997,1998],[2176,2177],[501,1761],[1758,1998],[1779,1899],[1997,2177],[2176,2596]],"seams":[],"caps":[[444,504],[1959,1899],[2656,2596]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2656,2596],[1,444,504],[2,1959,1899]],"arrivals":[[504,504],[1899,1899],[2596,2596]],"gates":[]}]}},
"108": {"n":"卡罗尔川 · 河堤入口","w":60,"h":45,"g":"KA8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADoPAQA6DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA5DwMAOQ8DADkPAwA4DwUANg8HADQPCAAPDwgAAQ8iABEPLQAPDyAAAQ8MADQPBwA1DwMAAg8CADUPBQD/D7cP","v":"KAADATkAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwE5AAMBOQADAToAAQE6AAMBOQADATkAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwE4AAUBNgAHATQACAEPAAgBAQAiAREALQEPACABAQAMATQABwE1AAMBAgACATUABQH/ALcA","fire":[],"ports":[[31,0,33,98,56],[109,41,0,15,68],[180,41,0,15,68]],"doorInfo":[{"cells":[[0,32,98,56,4],[0,33,98,56,4],[0,34,98,56,4]],"branch":""},{"cells":[[40,0,15,68,8],[41,0,15,68,8],[42,0,15,68,8]],"branch":"河堤异变前"},{"cells":[[40,0,15,68,8],[41,0,15,68,8],[42,0,15,68,8]],"branch":"河堤异变后"}],"falls":[],"inlets":[{"points":[[41,1]],"sources":[[109,15,69],[180,15,69]]}],"guideSites":[[44,33,"负伤的巴纳伊","108/30","从篝火附近往东沿河道右缘进支路。战胜自恋之兽后先回头给他药草瓶，继续进 Boss 身后地图会错过。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1981,2024],[101,2021]],"seams":[],"caps":[[41,101],[1980,1981]],"jumps":[],"fires":[],"sites":[[2024,2024]],"destinations":[[0,1980,1981],[1,41,101],[2,41,101]],"arrivals":[[101,101],[1981,1981]],"gates":[1721]}]},"gateNotes":[[41,28,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"109": {"n":"川边的河堤","w":30,"h":70,"g":"FAAGDxgABw8YAAYPGAAHDxAAAw8FAAcPDQAGDwUABw8KAAIPAQABDwMABQ8CAAYPCQABDwEAAg8IAAEPAwAFDwcAAQ8BAAIPCwABDwMABA8HAAIPDAADDwMAAw8HAAEPDgACDwUAAQ8EAAEPAQACDwYAAw8GAAIPCAAEDwcAAw8HAAIPBwADDxMAAg8GAAIPFAABDwEAAQ8FAAIPFgABDwYAAg8UAAEPCAABDxQAAQ8HAAMPEgADDwYABA8SAAEPAgABDwYAAg8QAAEPAQABDwIAAw8DAAMPEAACDwMABA8CAAQPDgACDwMAAg8BAAMPAgABDwEAAg8MAAIPBAACDwIAAw8BAAIPAQACDwoAAw8DAAIPBAADDwMAAg8KAAMPAgADDwUABA8BAAYPAQAFDwEAAQ8CAAMPCQACDwQAAQ8DAAEPAgACDwEAAw8EAA4PAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DAA0P","v":"wgADARoACAEUAAsBEQAMAREADgEQAAYBAwAGAQ4ABwEDAAcBDAATAQoAFAEBAAEBCAAWAQkAFAEKABQBCwASAQ0AEgEMABABAQABAQwAEAEPAA4BEQAMARMACgEUAAoBGAABARwAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwENAA==","fire":[],"ports":[[108,15,69,41,1],[180,15,25,15,17]],"doorInfo":[{"cells":[[14,69,41,1,2],[15,69,41,1,2],[16,69,41,1,2]],"branch":""},{"cells":[[15,25,15,17,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[765,735],[2085,2055]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2085,2055],[1,765,735]],"arrivals":[[2055,2055]],"gates":[]}]}},
"111": {"n":"老羊的店 · 店内","w":30,"h":30,"g":"/wAxAAEEFA8BAggAAQQUDwECCAABBAwAAQ8BAAEPBAABDwECCAABBAIPBAAHDwcAAQIIAAEEAgACDxAAAQIIAAEEDwADDwEAAQ8BAggAAQQCDxEAAQ8BAggAAQQDAAYPCwABAggAAQQBAAEPCgAEDwQAAQIIAAEEAQABDw4ABA8BAgkACQgBDAEAAQoICBMAAQQBAAECHAABCOAA","v":"/wBuAAwBAQABAQEABAENAAQBBwAHAQoAAgECABABCgAPAQMAAQENABEBCwADAQYACwEKAAEBAQAKAQQABAEKAAEBAQAOARgAAQEdAAEB/gA=","fire":[],"ports":[[32,15,21,17,4]],"doorInfo":[{"cells":[[15,21,17,4,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"guideSites":[[15,12,"老羊的柜台","111/15","从篝火向西到河边的小船，渡到对岸后进屋。回程在店外调查原船。"]],"landmarks":[[15,12,"老羊的柜台"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[370,375],[430,435],[370,430],[435,615]],"seams":[],"caps":[[645,615]],"jumps":[],"fires":[],"sites":[[375,375],[375,375]],"destinations":[[0,645,615]],"arrivals":[[615,615]],"gates":[375]}]}},
"112": {"n":"凄惨的旅宿","w":50,"h":20,"g":"/g8BCg4IAQwDDwEKCAgBDAEPAQoJCAEMCQ8BBgQPAQYEDwEGAw8BAAEGAw8BBgUPAQYEDwEGAg8BAAEPAQYDDwEAAQYJDwEGBA8BBgQPAQYEDwEGAw8BBgUPAQYJDwEGBA8BBgkPAQYBAAMPAQYBAAIPAQABBgEAAg8BAAEGAw8BBgUPAQYIDwEAAQYDDwEAAQYJDwEGAQACDwEAAQYBAAIPAQABBgEAAg8BAAECAQwBDwEKAQQFAAEGCA8BAAEGAQACDwEAAQYJDwEGBAABBgQAAQYEAAEGAw8BBgUAAQYFDwQAAQYEAAEGCQ8BBgEPAwABBgEPAwABBgEPAwABBgEPAgABBgUAAQYBDwIAAQ8BDgEPAwABBgEPAwABBgkPAQIBCAEMAQABCgEAAQgBDAEAAQoBAAEIAQwBAAEKAQQBDwEAAQ8BBgUPAQIBCAEMAQABCgEAAQgBDAEAAQoBAAEIAQwBAAEKAQQJDwEGAg8BAAQPAQAEDwEAAg8DAAEPBQADDwEABA8BAAQPAQABDwEGCQ8BBgIPAQAEDwEABA8BAAIPAwABDwUAAw8BAAQPAQAEDwEAAQ8BBgkPAQYBDyYAAQYJDwEGEgABDgUAAQ4OAAEGCQ8BAhIIAQABCAEMAQABCgEIAQAOCAEEHg8BBgEAAQYvDwEGAQABBhYP","v":"/wCWAAEBBAABAQIAAQEBAAEBAgABARMAAQEEAAEBCwABAQIAAQEBAAEBAgABAQEAAQECAAEBEwABAQEAAQECAAEBCwAEAQEABAEBAAQBEAAEAQEABAEMAAMBAgADAQIAAwECAAIBCAACAQMAAwECAAMBDQABAQQAAQEEAAEBAwABAQoAAQEEAAEBBAABAQ4AAQEEAAEBBAABAQIAAwEBAAUBAwABAQQAAQEEAAEBDgABAQQAAQEEAAEBAgADAQEABQEDAAEBBAABAQQAAQENACYBCwASAQEABQEBAA4BIAABATEAAQExAAEBFwA=","fire":[],"ports":[[114,26,19,25,3],[199,23,15,21,12],[199,29,15,21,12]],"doorInfo":[{"cells":[[26,19,25,3,2]],"branch":"","condition":"旅宿异变期间封闭，事件结束后恢复"},{"cells":[[23,15,21,12,8]],"branch":"","condition":"仅限旅宿异变期间"},{"cells":[[29,15,21,12,8]],"branch":"","condition":"仅限旅宿异变期间"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[774,778],[776,926]],"seams":[],"caps":[[773,774],[779,778],[976,926]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,976,926],[1,773,774],[2,779,778]],"arrivals":[[926,926]],"gates":[]}]}},
"113": {"n":"叹息的海边 · 食尸鬼巢穴入口","w":32,"h":22,"g":"/w//DwEAAQgeDwEAHw8BAgEAHw8BAh8PAQIfAAECFgACDwQAAQoDAA==","v":"/wD/AAIBHgABAR8AAgEfAAEBHwA3AQIACAE=","fire":[],"ports":[[26,0,21,26,66],[252,30,20,3,5]],"doorInfo":[{"cells":[[0,20,26,66,4],[0,21,26,66,4]],"branch":""},{"cells":[[30,20,3,5,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[641,669],[641,673]],"seams":[],"caps":[[670,669],[672,673]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,672,673],[1,670,669]],"arrivals":[[641,641],[669,669]],"gates":[]}]}},
"114": {"n":"客船亚特兰蒂斯","w":65,"h":24,"g":"CQ8BAhIAAQQtDwEGEg8BBi0PAQYSDwEGCw8BCgwIAQwUDwEGEgABBgsPAQYMDwEGFA8BBhIAAQYBDwEKAQwHDwEKAQQMDwEGFA8BBgIAAQoPCAEEAQ8BBg0PAQADDwIAAw8BBhQPAQYCAAEGAQ8CAA4PAQYKDwwAAQYUDwEGAgABAgEIAgAGCAIPBggBBBYAAQYUDwEGAgATDxYAAQYUDwEGAgATDwEABw8BAAEOCQADDwEGFA8BBhYABw8BAAECBggBDAIAAQoCCAEEFA8BBgMAAQ4aAAEGBg8BBgIAAQYXDwEGAwABAhoIAQQGDwEGAQABCgEEFw8BBgMAAQYWDwIACQ8BBgEAAQYYDwECAQwBAAEKAQACCAIPCAgBDAMAAQ8CAAEKAggCAAkIAQQBAAECAggCDwEMEw8BBgEPAQASDwIAEA8BAAUPAQYTDwEGAQ8BABAPBAAQDwEABQ8BBhMPAQYQAAIPAQABDwEAAw8UAAEGEw8BBhAAAw8CAAMPFAABBhMPAQYQAAMPAgADDxQAAQYTDwECAggBDAIAAQoKCAEMAQ8CAAEPAQABDwEKDggBDAIAAQoCCAEEFg8BBgIAAQYLDwEAAQ8DABAPAQYCAAEGGQ8BBgIAAQYNDwEAAQ8CAA8PAQYCAAEGGQ8BBgIAAQYLDwIAAg8CAA8PAQYCAAEGDQ8=","v":"zQASAS8AEgEvAAIBIAABAQMAAgEZAAIBHQAMARYAAgETABYBFgACARMAFgEWAAIBEwABAQcAAQEBAAkBGQAWAQcAAQEIAAIBGQADAQEAGgEIAAIBGQADASMAAQEaAAMBIwABARsAAQEkAAEBGwABASQAAQEbAAEBJAABARoAEAEIABQBFQAQAQgAFAEVABABCAAUARgAAgEiAAIBGwACASIAAgEbAAIBIgACARsAAgEiAAIBDgA=","fire":[],"ports":[[11,14,23,11,9],[11,50,23,31,9],[112,25,3,26,18]],"doorInfo":[{"cells":[[13,23,11,9,2],[14,23,11,9,2]],"branch":""},{"cells":[[49,23,31,9,2],[50,23,31,9,2]],"branch":""},{"cells":[[25,3,26,18,8]],"branch":"","condition":"朝上调查暗门，再调查一次"}],"falls":[],"tone":[-34,-34,38,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[486,15]],"zQASAS8AEgEvAAIBIAABAQMAAgEZAAIBHQAMARYAAgEUABUBFgACARMAFgEWAAIBEwABAQcAAQEBAAkBGQAWAQcAAQEIAAIBGQADAQEAGgEIAAIBGQADASMAAQEaAAMBIwABARsAAQEkAAEBGwABASQAAQEbAAEBJAABARoAEAEIABQBFQAQAQgAFAEVABABCAAUARgAAgEiAAIBGwACASIAAgEbAAIBIgACARsAAgEiAAIBDgA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[212,220],[271,277],[551,568],[661,681],[1116,1118],[1153,1154],[1443,1444],[1479,1480],[212,277],[271,1116],[551,681],[568,1153],[1118,1443],[1154,1479]],"seams":[],"caps":[[1508,1443],[1509,1444],[1544,1479],[1545,1480]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1508,1443],[0,1509,1444],[1,1544,1479],[1,1545,1480],[2,220,220]],"arrivals":[[220,220],[1443,1443],[1479,1479]],"gates":[]}]}},
"115": {"n":"南瓜的据点","w":23,"h":21,"g":"Yw8BAIkPAQAHDwEADg8BAAEPBQABDwEACg8BAAQPBQABDwEABA8BAAUPAQADDwIAAg8EAAEPAQAIDwIAAQ8PAAEPAgACDwcAAQ8DAAEPCAADDwEAAQ8CAAEPCQABDwMAAQ8CAAMPAgABDwMAAQ8FAAEPAgABDwMADQ8BABYPAQAWDwEACw8=","v":"/wAHAAUBEQAFAQwAAQEDAAIBAgAEAQEAAQEIAAIBAQAPAQEAAgECAAcBAQADAQEACAEDAAEBAQACAQEACQEBAAMBAQACAQMAAgEBAAMBAQAFAQEAAgEBAAMBDQABARYAAQEWAAEBCwA=","fire":[],"ports":[[42,11,20,19,1],[116,11,11,17,28]],"doorInfo":[{"cells":[[11,20,19,1,2]],"branch":""},{"cells":[[11,11,17,28,8]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[264,448]],"seams":[],"caps":[[471,448]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,471,448],[1,264,264]],"arrivals":[[264,264],[448,448]],"gates":[]}]}},
"116": {"n":"南瓜据点 · 内室","w":30,"h":30,"g":"bw8BCgUIAQwXDwEGBQ8BAgEMFg8BBgYPAQYHDwEKDggBBAYPAQYGDwEKAQQGDwEGCA8CAAQPAQYGDwEGBw8BBggPAgADDwEAAQYGDwEGAg8CAAIPAQABDw4AAQYGDwEGBAACDwEAAQ8OAAEGBg8BBgQAAg8PAAEPAQYGDwEGAQ8PAAEKBQgBBAYPAQYBDwYAAQ4HAAEKAQQMDwECBwgBAAMIAQ8DAAEPAQQXDwECAQ8DAAEPAQQXDwECAQ8DAAEPAQQXDwECAQ8DAAEPAQQMDwEKCggBAAEPAwABDwEABAgBDAcPAQYMDwMABg8BBgcPAQYMDwMABg8BBgcPAQYBCAQAAw8IAAUPAQYHDwEGAgAGCAMAAQ8CAAEPAQABDwQAAQYHDwEGCwAGDwIAAQ8BAAEGBw8BBgIABg8NAAEGBw8BBgEPFAABBgcPAQIBCAEMEQABCgEIAQQJDwECBggBDAMAAQ8BCgUIAQQSDwECAQwDAAEGGQ8BBgMAAQYKDw==","v":"6AACARwAAgEDAAEBCgACAQIAAQEBAA4BCAAEAQIAAQEBAA4BCAAEAQIADwEKAA8BDwAGAQEABwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBDwAFAQMACAEOAAsBAQACAQEAAQEBAAQBCQALAQYAAgEBAAEBCQACAQYADQEKABQBCwARARQAAwEcAAMBGwADAQsA","fire":[],"ports":[[115,17,29,11,11]],"doorInfo":[{"cells":[[16,29,11,11,2],[17,29,11,11,2],[18,29,11,11,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[887,857]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,887,857]],"arrivals":[[857,857]],"gates":[]}]}},
"117": {"n":"腐死海 · 水下通道","w":50,"h":60,"g":"/w//D/8P/w//D/8P/w//D2gPAQoFCCwPAQYuDwEKAggBBC4PAQYxDwEGLg8BCgIIAQQDDwEKAQgCDwEIKg8BAAEIAQ8BBCoPAQoBCAEPAQgBBAYPAQAiDwEKAggBDwEEBA8BAAUPAQAeDwEKAQgBDwEIAQQEDwIAAw8GAB0PAQgBBAQPAgABDwMAAw8GABoPAQoBCAEEBQ8QABoPAQQCDwIAAw8FAAMPBQAaDwEKAQQCDwwAAw8FAAMPAwgCDwIIAQ8ECAEPBwgBDwIIAQQBDwoAAw8EAAEKBwgYDwcAAg8CAAMPAQABCgIIBQACDyAAAg8DAAEKAggBAAIPAwABDwEAAg8BAAEIAQ8BCAEPAwgBDwcIAg8FCAEPBQgCDwYIBAACDwgA","v":"/wD/AP8A/wD/AP8A/wD/AP8AzAABATEAAQEnAAIBAwAGASMAAgEBAAMBAwAGASIAEAEdAAIBAwAFAQMABQEeAAwBAwAFARwACgEDAAQBIAAHAQIAAgEDAAEBCwAfAQIAAwFAAA==","fire":[],"ports":[[28,49,52,1,14],[118,0,58,33,9]],"doorInfo":[{"cells":[[49,51,1,14,6],[49,52,1,14,6],[49,53,1,14,6]],"branch":""},{"cells":[[0,58,33,9,4]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"crop":[0,40,50,20],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[2644,2648],[2684,2694],[2777,2784],[2825,2827],[2874,2875],[2901,2924],[2644,2694],[2684,2784],[2777,2827],[2825,2875],[2874,2924]],"seams":[],"caps":[[2649,2648],[2900,2901]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2649,2648],[1,2900,2901]],"arrivals":[[2648,2648],[2901,2901]],"gates":[]}]}},
"118": {"n":"腐死海 · 大王乌贼岔路","w":35,"h":33,"g":"BQ8BABUPAQIBAAIPAgABDwEABQ8BACIPAQAGDwEACQ8BAAIPAQgBDA0PAQAQDwMAAg8BCAEABQ8BCA0ABA8BAAQPAQIBDwIAAQ8CAAEPAgACDwEAAggCDwcIAg8BDAMPAgAEDwECCAADDwIAAg8DAAMPAwABBAIPBQAIDwEAAQ8BAgIPAQAODwUAAQ8CAAcPAQATDw0AAQ8DAAQPEAABBgQPDgACCAIPBAgBDwIIAg8BDAMABA8JAAEKBAgBDwMAAQ8BAAEPAgABDwMAAQQCAAIPAgACDwUAAQoCCAEAAQ8DAA4PCQABDwMAAQIFAAEPAQAODwoAAg8BAAECBQ8WAAEKBggBDwIAAw8CAAQIAw8BCAIPAQgBDwEIAQwFAAEKAQ8BAAQPBAADDwQAAg8EAAIPAwABBAEAAQ8CAAEKAgAEDwIAAg8GAA4PAwABDwECAQABDw4ADg8EABEPEgARDwkIAQ8DCAEMAQABDwIAAQoBDwEIAw8CCAEPCAgCDwgAAg8BAAEEAQADDwECAQACDw0AAg8IAAIPAQABBAEAAw8BAgEAAg8BAAEPGAABBAQAAQIGAAIPDQABDwcAAQQDAAEPAQICDwIAAQ8BAAIPEQABDwMAAQQDAAEOBQ8BAhAAAQ8HAAEEAw8BBh8PAwABAgIPAQABDwEIGg8DAAECAQABDwEAAg8DCAEACAgRAAECBAADDwoAEQgBAAEPAQABDwEAAw8KAAEPAgABDwMAAQ8DAAMPBQABDwEAAw8MAAEPBAABDwIAAQ8CAAIPAQABDwIAAQ8CAAMPAQABDwkA","v":"BQABASIAAQEiAAEBEAABAREAAQEQAAMBAgACAQYADQEEAAEBBAABAQEAAgEBAAIBAQACARQAAgEEAAkBEwAFAQgAAQEBAAEBEQAFAQEAAgEHAAEBEwANAQEAAwEEABEBBAAOAQ4AAwEEAAkBEwACAQIAAgECAAUBFgAJAQEAAwEWAAoBAgABAQgAFAEdAAUBHgABAQEAAgEfAAMBIAAEAREAEgEfAAEBAQACAR8AAQEiAAEBIgAEAR8AAwEgAAMBQwADASAAAwESABEBewA=","fire":[],"ports":[[119,17,4,25,48],[117,34,9,1,58],[123,0,19,28,12],[123,0,29,28,22],[124,0,4,56,4],[120,0,9,29,13],[122,0,14,29,12],[140,5,0,11,18]],"doorInfo":[{"cells":[[17,4,25,48,8]],"branch":""},{"cells":[[34,9,1,58,6]],"branch":""},{"cells":[[0,19,28,12,0]],"branch":""},{"cells":[[0,29,28,22,0]],"branch":""},{"cells":[[0,4,56,4,0]],"branch":""},{"cells":[[0,9,29,13,0]],"branch":""},{"cells":[[0,14,29,12,0]],"branch":""},{"cells":[[5,0,11,18,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[141,145],[226,230],[260,261],[265,266],[294,295],[301,306],[316,329],[341,348],[491,504],[666,679],[40,145],[192,227],[226,261],[230,265],[260,295],[266,301],[294,679],[306,341]],"seams":[],"caps":[[5,40],[140,141],[157,192],[315,316],[349,348],[490,491],[665,666],[1015,1016]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,157,192],[1,349,348],[2,665,666],[3,1015,1016],[4,140,141],[5,315,316],[6,490,491],[7,5,40]],"arrivals":[[40,40],[141,141],[192,192],[316,316],[348,348],[491,491],[666,666],[1016,1016]],"gates":[]}]}},
"119": {"n":"海底神殿","w":51,"h":50,"g":"/w/MDwEMMg8BAAEMMQ8CAAEMMA8DAAEMLw8EAAEMLg8FAAEMLQ8GAAEMKw8BCgcAAQgBDCcPAQoBCAoAAQwlDwEKDAABBCEPAQoDCA4AAQwbDwEKBAgTAAEMGg8BAhgAAQwXDwEKAQgaAAEMEQ8BCgQIHQACCAEMDQ8BCiUABAgBDAYPAQoBCCsAAQgBDAMAAQouAAEEAQ8BAAEPAQIqAAEEBQ8BAAUPAQImAAEEBQ8BAAUPAQImAAEEBA8DAAQPAQImAAEEAQ8KAAECJgABBAEPAgABDwMAAQ8BAAEPAQABDwECJQABBAQPAwABDwIAAg8BAiUAAQQCDwEAAQ8EAAIPAQABDwECJQABBAMPBwACDwECJQABBAMABQ8EAAECJgABDAEAAQ8CAAEPAQABDwEAAw8BAiYAAQQBDwEAAQ8DAAEPAgACDwECJgABBAEAAg8FAAEPAQABCicAAQQBAAIPAgACDwMAAQInAAEEAw8GAAEPAQInAAEEBgABDwIAAQopAAEMBgABDwEKKgABBAEAAQ8DAAEPAQABAisAAQwFAAEKLQABDAIAAQ8BAAECLQABBAMAAQovAAEMAQABCjAAAQQBAAECMAABBAEAAQIYAA==","v":"/wD/AP8A/wD/ABgAAwExAAEBMgABATIAAQExAAMBLQAKASkAAgEBAAMBAQABAQEAAQEsAAMBAQACAS0ABAEuAAcBMQAEASoAAgEBAAEBAQABAS4AAwEBAAIBLQAFAQEAAQEsAAIBAgADASwABgEqAAYBAQACASsABgEtAAEBAQADAS8ABQEvAAIBAQABAS8AAwExAAEBMgABATIAAQEZAA==","fire":[],"ports":[[118,25,49,17,5]],"doorInfo":[{"cells":[[25,49,17,5,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[2524,2473]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2524,2473]],"arrivals":[[2473,2473]],"gates":[]}]}},
"120": {"n":"腐死海 · 神殿附近的支路","w":31,"h":25,"g":"PgB8DwEIBg8CAAIIAw8BAAEIAQABCAQPAQgCDwEIAQ8ECAEABA8BAAIPAQACDwQAAg8BAAQPBQAEDwEIBQABDwEAAQQPDwECAQ8BBgIPAQAZDwECAQABDwIAAQYBDwIACQ8DAAIPAQABDwMAAw8BAgIPBAABBAkPCQABDwMACA8BBAUPEgAHDwEEDAADDxAABAgBDAcAAw8HAAEKAwgBDwMIBQABBAMAAQ8JAAEPAgABDwECAw8GAAIPAQABBAEAAQ8IAAEPBAABDwEAAQIKAAIPAQAICAEPCAgYAAIPAwACDwEABA8BAAgPAQAEDw0ABA8DAAMPCAADDwUABA8DAAIPCQACDwIAAg8FAAYPAwACDw0AAg8OAAIPDQACDzIA","v":"/wBCAAMBAgABAQEAAwEUAAkBAQADAQ4AEgEIAAwBAwAPAQYABwEDAAcBDgADAQEACQEBAAIBDwABAQEACAEBAAQB/wADAA==","fire":[],"ports":[[118,30,13,1,9]],"doorInfo":[{"cells":[[30,13,1,9,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[433,432]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,433,432]],"arrivals":[[432,432]],"gates":[]}]}},
"121": {"n":"结局 · 事件落点","w":30,"h":29,"g":"/w//D/8PaQ8=","v":"/wD/AP8AaQA=","fire":[],"ports":[],"doorInfo":[],"falls":[],"inlets":[{"points":[[14,13]],"sources":[[175,10,7]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[],"gates":[]}]}},
"122": {"n":"腐死海 · 乌贼岔路的侧室","w":31,"h":25,"g":"uw8BCAEAAQgBDwEIAQ8BCAEPAggBDwEIBg8CCAEPAQgBDwEIAw8BCAEPAQgDAAEPAQABDwEAAg8BBA4PAQIDDwIAAg8BAAEPAQABDwIAAQ8BAAEEDg8BAgEAAQ8CAAEPCgABBAIABw8BAAIPAgABDwECAw8DAAEECQ8DAAIPAgACDwQABw8BAAEECA8MAAEPAgAGDwEAAQQPAAEPDwABCAEPBQgBDA8AAQoCCAIPAQgGAAIPAQABBAEPAQACDwEAAQ8HAAEPAQABAgIPAQABDwEAAQ8EAAEPAwABBAIAAg8HAAEPAgABCgUAAQ8DAAEPBQABBAEAAQ8FAAEPBQABDwECBAABDwgAAQ8CAA4IAQ8BAAEPBQABDwgAAQ8EAAEPAQABDwIAAQ8OAAEPAwABDwQAAQ8IAAEPAgABDwUAAQ8CAAEPBwABDwUAAQ8HAAEPAgABDwkAAQ8GAAEPBQABD2cA","v":"/wAiAAIBCgACARIAAwECAAIBAgAEAREADAEBAAIBCAAPAQEADQEKAA8BEQABAQIAAQEBAAcBAQABARAAAgECAAcBAQACAREAAQEBAAUBAQAFAf8AAQA=","fire":[],"ports":[[118,30,12,1,14]],"doorInfo":[{"cells":[[30,12,1,14,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[402,401]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,402,401]],"arrivals":[[401,401]],"gates":[]}]}},
"123": {"n":"腐死海 · 西侧岔路","w":30,"h":25,"g":"PA8DCAIPAwgBDwEIAQAGCAEPAQgCDwIIAQ8BCAIPAwgDAAIPAQABDwMAAg8BAAIPDAABDwMAAQ8CAAIPAQQPDwECAQABDwMAAQ8EAAMPAQAQDwMAAQ8FAAIPAQABDwEEAw8CAAEPAwABDwUAAQICAAEPAQACDwEAAQ8BAAIPAgABBAEAAg8FAAEPBAACDwECBQABDwIAAQ8DAAEPAQQLAAEPAwABAgEPAQACDwYAAQ8CAAEEBwABDwYAAQ8BAgUAAQ8BAAcPBAABDwMAAg8FAA8PDwAIDx4ABQgCDwQIAQwEAAEKAQ8BCAIPBAgBDwQIAwABDwcAAQQEAAECAgACDwcAAQ8CAAEPAwABDwEAAw8BAAEEBAABAgEAAQ8FAAEPAgABDwgAAQ8EAAEEAQ8DABQPAQICDwEAAQ8BBAQAGg8EAAEKAwgBDwEIAQ8BCAEAAg8FCAIPAQgHDwQAAQICDwgAAw8FAAIPAQgDDwEMBAAODwQAAQ8CAAEPAQACDwEEBAAODwcABA8BAAEMHgACDwcIAg8GCAsPAgACDwkAAQ8CAAEPAgA=","v":"vgACAQEAAwEBAAUBDwABAQIABQEBAAQBEQALAQEAAwEPAAcBAQAGARAABAEBAAMBAgAFAQ8ADwEIAB4BDAAEARoABAEaAAQBGwADARoABAEaAAQBGgAEARoABAEaAAQBGwARATwA","fire":[[13,10]],"ports":[[118,29,12,1,19],[118,29,22,1,29],[124,0,12,56,11]],"doorInfo":[{"cells":[[29,12,1,19,0]],"branch":""},{"cells":[[29,22,1,29,0]],"branch":""},{"cells":[[0,12,56,11,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[277,283],[342,351],[361,367],[381,388],[675,688],[277,367],[282,342],[345,675],[351,381]],"seams":[],"caps":[[313,283],[360,361],[389,388],[689,688]],"jumps":[],"fires":[[313,283]],"sites":[],"destinations":[[0,389,388],[1,689,688],[2,360,361]],"arrivals":[[361,361],[388,388],[688,688]],"gates":[]}]}},
"124": {"n":"腐死海 · 住所外","w":58,"h":50,"g":"bg8BCgUINA8BBjkPAQY5DwEGBQA0DwEGAQABCgEIAQ8BCDQPAQYBAAECAQ8CADQPAQYBAAECAgA1DwEEAQABAgEAAQ8BADIPAQYCDwEANg8BBgIPAQANDwEKBQgBDCIPAQYHAAkPAQYFDwEGIg8BBgcACQ8BBgUPAQYkDwEADg8BBgIPAQACDwEGJA8BAA4PAQYFAAEGJA8BAA4PAQ4FAAEOGA8DCAEPAwgBDwEIAw8BAAQPAQgJDwEGBQABBiQPAQADDwECCg8BBgEPAwABDwEGEg8BCgEPAQgBDwEMDQ8BAAMPAQIBAAcIAQwBDwEGBQABBgIPAQoMCAIPAQwEDwEGDQ8BAAMPAQIBAAcPAQYBDwEGBAABCgEAAggBBA4PAQYEDwEGDAABDwEAAg8BAAkPAQIBCAEEBAAUDwEKAggBDwEEEQABAgEACg8EABsPAQAaDwQAGw8BABoPBAAbDwEAEA8ECAIPAQwDDwQAFQ8BCgIPAQwCDwEAGg8EABsPAQAaDwQAGw8BABoPBAAbDwEABw8BCgEPAwgCDwIICg8EABMPAQYGAAEPAQABDwQAAQ8BAAECAQACDwUACg8EABMPAQYPAAQPAQABDwMACg8EAAYPAQgBDwEIAQ8DCAEAAggBAAEIAw8BABYPAggBDwIIAQ8BDAMPBAAVDwEAIA8EABUPAQAgDwQAFQ8BACAPBAAVDwEAIA8EABUPAQAgDwQABQ8BAAEPAgABDwUAAg8BAAMPAQAZDwQAAw8NAAEPAQAEDwEAAg8HAAEPAwABDwIAAQ8BAAIPAgABDwEAAQ8BAAUPBAADDw8ABA8IAAEPBwABDwoABQ8zAAcPAgADDwEACQ8IAAEPBAABDxAAAQ8FAAcPAgADDwQAAQ8HAAEPAwABDxQAAg8EAAIPAwAFDw0AAQ8MAAEPDAABDwIAAg8EAAIPAwAFDxgAAQ8EAAEPCAACDwsAAQ8BAAUPAQABDxMAAQ8LAAEPDAABDwYABQ8EAAEPEAABDw4AAQ8LAAIPAwAFDwoAAQ8FAAEPBwABDwIAAQ8FAAEPBQACDwIAAQ8EAAIPAgB3Dw==","v":"/wAeAAUBNQABATkAAQE5AAEBOQABATkAAQE5AAEBNwAHATMABwE0AAEBEQABAScAAQEPAAUBJQABAQ8ABQElAAEBDwAFASUAAQEQAAMBJgABAQ8ABQElAAEBDwAEARkADAEBAAEBAgABAQwABAEZABEBDAAEARsAAQEaAAQBGwABARoABAEbAAEBGgAEARsAAQEaAAQBGwABARoABAEbAAEBGgAEARsAAQEaAAQBFAAGAQEAAQEBAAQBAQABARMABAEUAA8BEwAEARUAAQEgAAQBFQABASAABAEVAAEBIAAEARUAAQEgAAQBFQABASAABAEVAAEBIAAEAQUAAQEBAAIBAQAFAQYAAQEZAAQBAwANAQEAAQEEAAEBAgAHAQEAAwEBAAIBAQABAQIAAgEBAAEBAQABAQUABAEDAA8BBAAIAQEABwEBAAoBBQAzAQcAAgEDAAEBCQAIAQEABAEBABABAQAFAQcAAgEDAAQBAQAHAQEAAwEBABQBAgAEAQIAAwEFAA0BAQAMAQEADAEBAAIBAgAEAQIAAwEFABgBAQAEAQEACAECAAsBAQABAQUAAQEBABMBAQALAQEADAEBAAYBBQAEAQEAEAEBAA4BAQALAQIAAwEFAAoBAQAFAQEABwEBAAIBAQAFAQEABQECAAIBAQAEAQIAAgF3AA==","fire":[],"ports":[[123,57,12,1,12],[118,57,4,1,4],[125,12,14,14,22]],"doorInfo":[{"cells":[[57,11,1,12,0],[57,12,1,12,0]],"branch":""},{"cells":[[57,4,1,4,0]],"branch":""},{"cells":[[12,14,14,22,8]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[285,288],[690,694],[882,883],[1259,1270],[1775,1781],[2217,2226],[2236,2239],[2284,2286],[2291,2294],[2344,2349],[285,691],[690,1270],[694,752],[883,2217],[1259,1781],[1775,2239],[2226,2284],[2236,2294],[2286,2344],[2291,2349]],"seams":[],"caps":[[289,288],[753,752],[824,882]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,753,752],[1,289,288],[2,824,882]],"arrivals":[[288,288],[694,694],[882,882]],"gates":[]}]}},
"125": {"n":"海象的住所","w":28,"h":24,"g":"7g8BABoPAwAYDwUADg8PAA0PAgAEDwoADA8CAAYPCAAMDwIABQ8IAAEPAQALDwIABg8HAA0PAgAGDwEAAQ8FABYPBQATDwEABA8DABkPAwAZDwMAGQ8DABkPAwAZDwMADA8=","v":"7gABARoAAwEYAAUBDgAPAQ0AAgEEAAoBDAACAQYACAEMAAIBBQAIAQ0AAgEGAAcBDQACAQYAAQEBAAUBFgAFARgAAwEZAAMBGQADARkAAwEZAAMBGQADAQwA","fire":[],"ports":[[124,14,23,12,15],[10,4,16,31,1]],"doorInfo":[{"cells":[[13,23,12,15,0],[14,23,12,15,0],[15,23,12,15,0]],"branch":""},{"cells":[[3,16,30,1,0],[4,16,31,1,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"guideSites":[[14,10,"希伏契","125/10","在住所和希伏契交谈。去船之墓场要乘房间左侧的升降机。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[312,322],[423,424],[294,630],[312,424]],"seams":[],"caps":[[452,424],[658,630]],"jumps":[],"fires":[],"sites":[[294,294]],"destinations":[[0,658,630],[1,452,424]],"arrivals":[[423,423],[424,424],[630,630]],"gates":[294]}]}},
"126": {"n":"熏烟之森 · 中段","w":110,"h":26,"g":"FA8BAGsPAwBpDwYAZw8CAAEPAQACDwEAIQ8BAAsPAQAMDwEAKw8ZAAYPCgAMDwEEDQABDwEAKA8XAA0PGAABDwkABA8BACIPBgADDw4ADg8bAAEPCAACDwIAIA8FAAEEBA8OAA4PAwABDyUAHg8GAAEEBA8PAAwPIgABDwgAEw8QAAEEAw8DAAEPDwAIDxsABQ8NABIPQwABBAYABQ8EAAEPAwABDwQAEg9DAAEEAQ8FAAUPCQABDwgAAQ8BAAEPAQABD0EAFg8PAAMPAgABDwoACg8UAAEPDgABDwcAAQ8DABgPHQALDxoAAQ8TABcPEQAEDwcADg8PAAMPGgAZDwIAAQ8FAAEPAgABDwQABQ8GAA8PDQAEDxMAAQ8HABgPDgAIDwECAQABBBIPDAAEDxsAGw8CABAPAQABAgEAAQQBABIPDAACDxwABg8BABQPAgAQDwQAFA8TAAEPBwABDwsABw8DABMPAgAQDwQAFQ8EAAEPHwAJDwMAEw8CABAPAwAXDwEAKw8DABMPAgAPDwQAQw8DABIPBAAGDwIAAQ8IAEQPKgBEDxEAAQ8XAHUP","v":"FAABAWsAAwFpAAYBZwACAQEAAQECAAEBLQABAQwAAQErABkBBgAKAQwADgEBAAEBKAAXAQ0AGAEBAAkBBAABASIABgEDAA4BDgAbAQEACAECAAIBIAAGAQQADgEOAAMBAQAlAR4ABwEEAA8BDAAiAQEACAETABEBAwADAQEADwEIABsBBQANARIASgEFAAQBAQADAQEABAESAEQBAQAFAQUACQEBAAgBAQABAQEAAQEBAEEBFgAPAQMAAgEBAAoBCgAUAQEADgEBAAcBAQADARgAHQELABoBAQATARcAEQEEAAcBDgAPAQMAGgEZAAIBAQAFAQEAAgEBAAQBBQAGAQ8ADQEEABMBAQAHARgADgEIAAMBEgAMAQQAGwEbAAIBEAAEARMADAECABwBBgABARQAAgEQAAQBFAATAQEABwEBAAsBBwADARMAAgEQAAQBFQAEAQEAHwEJAAMBEwACARAAAwEXAAEBKwADARMAAgEPAAQBQwADARIABAEGAAIBAQAIAUQAKgFEABEBAQAXAXUA","fire":[[87,13]],"ports":[[47,0,11,21,45],[127,109,12,1,14],[182,38,4,15,10],[182,45,4,28,10]],"doorInfo":[{"cells":[[0,9,21,45,4],[0,10,21,45,4],[0,11,21,45,4],[0,12,21,45,4]],"branch":""},{"cells":[[109,11,1,14,6],[109,12,1,14,6],[109,13,1,14,6]],"branch":""},{"cells":[[38,4,15,10,6]],"branch":""},{"cells":[[45,4,28,10,4]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"guideSites":[[63,18,"太阳之铠宝箱","126/34","回森林中段可以顺路取宝箱。救活兔骑士后，在班达斯奈奇、贾布加布、贾巴沃克三战分别召唤他并取胜。"],[93,11,"小红帽","126/54","到森林中段的篝火。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[474,477],[486,494],[604,617],[727,728],[838,854],[901,915],[928,929],[1010,1011],[1025,1028],[1037,1038],[1101,1120],[1138,1147],[1299,1303],[1404,1409],[1420,1428],[1523,1530],[2153,2154],[2503,2504],[2594,2613],[474,914],[489,929],[494,604],[617,727],[728,838],[854,2504],[901,1011],[915,1025],[928,1038],[1010,1120],[1028,1138],[1037,1147],[1101,1211],[1299,1409],[1303,1523],[1420,1530],[2154,2594],[2503,2613]],"seams":[],"caps":[[478,477],[485,486],[1210,1211],[1429,1428],[1517,1407],[2043,2153]],"jumps":[],"fires":[[1517,1407]],"sites":[[2043,2153],[1303,1303]],"destinations":[[0,1210,1211],[1,1429,1428],[2,478,477],[3,485,486]],"arrivals":[[477,477],[486,486],[1101,1101],[1428,1428]],"gates":[]}]}},
"127": {"n":"熏烟之森 · 空地","w":42,"h":29,"g":"/w/pDwEAKQ8BAA8PBAADDwwAAw8JAAMPDAADDwwAAw8JAAMPDAADDwUAAQ8SAAMPAgABDwUAAg8RAAMPEQAFDwIAAw8KAAEEBQ8IAAMPBQAFDwIAAw8KAAcPBgABBAMPBQAFDwIAAw8JABMPAQIBDwIABA8DAAMPCQATDwECBACADwQAAw8JABMPCwADDwkAEw8LAAMPCQATDwsAAw8JABMPCwADDwkAEw8HAA==","v":"/wDpAAEBKQABAQ8ABAEDAAwBAwAJAQMADAEDAAwBAwAJAQMADAEDAAUBAQASAQMAAgEBAAUBAgARAQMAEQEFAAIBAwALAQUACAEDAAUBBQACAQMACgEHAAcBAwAFAQUAAgEDAAkBEwABAQEAAgEEAAMBAwAJARMABQH/AFMA","fire":[],"ports":[[126,0,14,108,12],[128,41,14,1,5],[133,26,12,14,23]],"doorInfo":[{"cells":[[0,13,108,12,4],[0,14,108,12,4],[0,15,108,12,4]],"branch":""},{"cells":[[41,13,1,5,6],[41,14,1,5,6],[41,15,1,5,6]],"branch":""},{"cells":[[26,12,14,23,8]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[793,15]],"/wDpAAEBKQABAQ8ABAEDAAwBAwAJAQMADAEDAAwBAwAJAQMADAEDAAUBAQASAQMAAgEBAAUBAgARAQMAEQEFAAIBAwALAQUACAEDAAUBBQACAQMACgEHAAcBAwADAQEAAQEFAAIBAwAJARMAAQEBAAIBBAADAQMACQETAAUB/wBTAA=="]},"guideSites":[[9,13,"巴纳伊的召唤书","127/32","从中段篝火向东进入空地，过雾门前读召唤书。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[553,564],[568,576],[589,591],[622,628],[648,652],[675,679],[702,706],[553,679],[564,648],[568,652],[576,702],[591,675],[622,706]],"seams":[],"caps":[[530,572],[588,589],[629,628]],"jumps":[],"fires":[],"sites":[[555,555]],"destinations":[[0,588,589],[1,629,628],[2,530,572]],"arrivals":[[572,572],[589,589],[628,628]],"gates":[648,706]}]},"gateNotes":[[18,15,"雾门","面朝雾门调查，选择进入，然后继续向前。"],[34,16,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"128": {"n":"熏烟之森 · 东端","w":28,"h":20,"g":"Sg8CAAIPAQAXDwIAAg8BAAUPEAAGDwEABQ8bAAEPEQABDwcAAQ8BAAcPFQAHDwEAAQ8TAAgPEgABDwEACA8DAAEPBQABDwoACA8UACQPFAAIDxQACA8UAAgPFAAIDxQACA8UAAgPFAABDw==","v":"TgABARsAAQEFABABBgABAQUAGwEBABEBAQAHAQEAAQEHABUBBwABAQEAEwEIABIBAQABAQgAAwEBAAUBAQAKAQgAFAHhAA==","fire":[],"ports":[[127,0,5,40,14],[129,22,4,32,11]],"doorInfo":[{"cells":[[0,4,40,14,4],[0,5,40,14,4],[0,6,40,14,4]],"branch":""},{"cells":[[22,4,32,11,0]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[141,162]],"seams":[],"caps":[[134,162],[140,141]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,140,141],[1,134,162]],"arrivals":[[141,141],[162,162]],"gates":[]}]}},
"129": {"n":"鱼市场升降机","w":80,"h":100,"g":"JwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQIyAAEEAg8CABgPAQIrAAEEIw8BAisAAQQLDwMADw8BAAUPAQIrAAEEBw8FAAEPCwALDwECKwABBAEAAQ8BAAEPFwAIDwECKwABBAoAAQ8NAAsPAQIrAAEEAw8CAAIPBQABDwEAFQ8BAiwABwgBDAEAAQoFCAEMEw8BAjMAAQQBAAECBQABBBMPAQI0AAEIBgABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEEEw8BAjsAAQQTDwECOwABBBMPAQI7AAEECQ8BAAkPAQI7AAEECQ8BAAkPAQI7AAEECQ8BAAkPAQI7AAEECQ8BAAkPAQI7AAEEAw8NAAMPAQI7AAEEAg8PAAIPAQIwAAEEBQ8BAAUPEQACDwECMAABBAsPEgABDwECMAABBAEAAg8CAAEPFQADDwECMAABBBoABA8BAjAAAQQKAAEODgAFDwECMQAECAEMAQABCgMIAQATCDYAAQQBAAECTQABBAEAAQJOAAEI/wD/AK8A","v":"/wD/AAUAAwFJAAUBAQALATgAAQEBAAEBAQAXATUACgEBAA0BOwACAQIABQEBAAEBSgABAU8AAQH/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AdAABAU8AAQFPAAEBTwABAUkADQFCAA8BPwARAT8AEgEzAAEBAgACAQEAFQE1ABoBNgAKAQEADgE8AAEBTwABAU8AAQH/AP8A/wA=","fire":[],"ports":[[128,32,12,22,5],[86,34,90,60,73]],"doorInfo":[{"cells":[[32,12,22,5,2]],"branch":""},{"cells":[[34,90,60,73,2]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[6692,15],[6846,15]],"/wD/AAUAAwFJAAUBAQALATgAAQEBAAEBAQAXATUACgEBAA0BOwACAQIABQEBAAEBSgABAU8AAQH/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AdAABAU8AAQFPAAEBTwABAUkADQFCAA8BPwAMAQEABAE/ABIBMwABAQIAAgEBAAsBAQAJATUAGgE2AAoBAQAOATwAAQFPAAEBTwABAf8A/wD/AA=="]},"guideSites":[[34,85,"魔书【看不见的身体】","129/15","从中段篝火沿东侧通道走到森林尽头，乘升降机下行，到下层调查尸体。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[672,688],[6523,6529],[6602,6603],[6680,6682],[6835,6840],[6914,6915],[672,912],[6289,6529],[6523,6603],[6602,6682],[6680,6840],[6835,6915],[6914,7154]],"seams":[],"caps":[[689,688],[992,912],[6209,6289],[6834,6835],[7234,7154]],"jumps":[[6209,689,"lift",6289,688],[689,6209,"lift",688,6289]],"fires":[],"sites":[[6834,6835]],"destinations":[[0,992,912],[1,7234,7154]],"arrivals":[[912,912],[7154,7154]],"gates":[]}]}},
"130": {"n":"坦尼尔桥","w":23,"h":40,"g":"fA8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUAEg8FABIPBQASDwUADg8MAAsPCQAODwgADw8JAA4PCQAODwkAEg8JAA4PCQAFDw==","v":"fAAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBDgAMAQsACQEOAAgBDwAJAQ4ACQEOAAkBEgAJAQ4ACQEFAA==","fire":[],"ports":[[4,11,39,65,11],[131,10,29,11,7]],"doorInfo":[{"cells":[[10,39,65,11,0],[11,39,65,11,0],[12,39,65,11,0]],"branch":""},{"cells":[[9,10,11,7,8],[9,11,11,7,8],[9,12,11,7,8],[9,13,11,7,8],[9,14,11,7,8],[9,15,11,7,8],[9,16,11,7,8],[9,17,11,7,8],[9,18,11,7,8],[9,19,11,7,8],[9,20,11,7,8],[9,21,11,7,8],[9,22,11,7,8],[9,23,11,7,8],[9,24,11,7,8],[9,25,11,7,8],[9,26,11,7,8],[9,27,11,7,8],[9,28,11,7,8],[9,29,11,7,8],[10,10,11,7,8],[10,11,11,7,8],[10,12,11,7,8],[10,13,11,7,8],[10,14,11,7,8],[10,15,11,7,8],[10,16,11,7,8],[10,17,11,7,8],[10,18,11,7,8],[10,19,11,7,8],[10,20,11,7,8],[10,21,11,7,8],[10,22,11,7,8],[10,23,11,7,8],[10,24,11,7,8],[10,25,11,7,8],[10,26,11,7,8],[10,27,11,7,8],[10,28,11,7,8],[10,29,11,7,8],[11,10,11,7,8],[11,11,11,7,8],[11,12,11,7,8],[11,13,11,7,8],[11,14,11,7,8],[11,15,11,7,8],[11,16,11,7,8],[11,17,11,7,8],[11,18,11,7,8],[11,19,11,7,8],[11,20,11,7,8],[11,21,11,7,8],[11,22,11,7,8],[11,23,11,7,8],[11,24,11,7,8],[11,25,11,7,8],[11,26,11,7,8],[11,27,11,7,8],[11,28,11,7,8],[11,29,11,7,8]],"branch":""}],"falls":[],"tone":[-68,-68,40,68],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[700,701],[701,885]],"seams":[],"caps":[[677,700],[908,885]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,908,885],[1,677,700]],"arrivals":[[885,885]],"gates":[]}]}},
"131": {"n":"桥之端","w":23,"h":22,"g":"cw8GCAEMCQABCgYIBgABBAkAAQIMAAEECQABAgwAAQQJAAECDAABBAkAAQIMAAEECQABAg0AAwgBDAEAAQoDCBEAAQQBAAECFAABBAEAAQIUAAEEAQABAhQAAQQBAAECFAABBAEAAQIUAAEEAQABAhQAAQQBAAECFAABBAEAAQIUAAEEAQABAhQAAQQBAAECCgA=","v":"egAJAQ4ACQEOAAkBDgAJAQ4ACQEOAAkBEgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQELAA==","fire":[],"ports":[[56,11,21,24,19]],"doorInfo":[{"cells":[[11,21,24,19,2]],"branch":""}],"falls":[{"k":"safe","p":[[11,21]],"t":[56,24,19]}],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[222,15]],"egAJAQ4ACQEOAAkBDgAJAQ4ACAEPAAkBEgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQELAA=="]},"inlets":[{"points":[[11,7]],"sources":[[130,10,29]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[172,471]],"seams":[],"caps":[[494,471]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,494,471]],"arrivals":[[172,172]],"gates":[]}]}},
"132": {"n":"兔之国","w":60,"h":38,"g":"CQABBAIPAQIWAAQPFgAEDwQAAQQCDwECFgAEDxUABg8DAAEEAg8BAi8ABg8DAAEEAg8BAgQAAw8JAAMPHAAGDwMAAQQCDwECBAADDwgABQ8bAAYPAQABBAYPAwADDwgABQ8bAAYPAQABBAYPAwADDwUAAQQJDwECAgABBAwPAQIIAAYPAQABBAEABA8BAAECAgADDwIAAQQMDwECAgABBAwPAQIIAAYPAQABBAEABA8BAAgPAQYDDwIABQ8CAAECAgABBAwPAQIPAAEEBgAIDwEGBQAFDwIAAQICAAEEDA8BAgQPCwABBA4AAQYBAAEKAQwCAAUPAgAQDwECBA8LAAEEBQABCgEIAQwGAAEGAQABAgEEAgAFDwIABA8MAAECBA8MAAIIAQwBAAEKAgABBAYAAQYBAAIPAgAFDxIAAQIEDwsABA8BAAECAgABBAYAAQ8BAAIPFAABDwQAAQIEDwsABA8BAAQPBgABDwwAAQoCCAEMDAABAg8AAQQEAAQPCAABCgEMAQABDwUAAQ8BAAECAgABBAwAAQIPAAEEDAABDwEAAQoBCAEPAQQJAAECAQABDwEAAQgBDAIAAQoHCBAAAQQBAAEKAQgBDAEAAQoBCAEMBgABAgMPAQwCAAEKAggBDAEAAQoEDwEAAQQCAAECFwABBAEAAQIBAAEEAQABAgIAAQwBAAEKAQwBAAEKAQADDwEEAgABAgIAAQQBAAECAgABDwIAAQQCAAECFwABBAEAAQIBAAEEAQABAgIAAQQBAAIPAQABAgEAAw8BBAIABA8BAAcPAgADDwECFAABBAEAAw8BAAECAgABBAEAAg8BAAECAQADDwEEAgAEDwEABw8CAAMPAQINAAMPBAABBAEAAw8BAAECAgABBAQAAQIBAAMPAQQTAAECDQADDwQAAQQFAAECAgABBAEAAQoBDAEAAQIBAAMPAQABDAEAAQoDCAEMAQABCgMIAQwBAAEKAggEDwwABQ8CAAEEBQAEDwEAAg8BAAcPAQAFDwEABQ8BAAgPAQIKAAUPAgABBAEAAQ8BAAEPAQAEDwEAAg8BAAcPAQAFDwEABQ8BAAQPAQADDwECCgAFDwIAAQQpAAECAQAODwIAAQQFAAEKAQgBDAYAAQoBCAEMCwABCgEMCwABAgEAAQ8IAAQPAwABBAUAAw8GAAECAQABBAsAAQIBBAsAAQIBAAEPCAAFDwIAAQQBAAEPAQABDwEAAw8GAAECAQABBAsAAQIBBAsAAQIBAAEPCAAFDwIAAQQOAAECAQABBAsAAQIBBAEACQ8BAAECAQAJDwcAAQQFAAEKAQgBDAEABA8BAAECAQABBAsAAQIBBAsAAQISAAUIAwABCAQPAQgDAAMIAQwDAAEKAwgCAAsIHAAEDwcAAQQDAAECLAAEDwcAAQQDAAECLAAEDwcAAQQDAAECNwABBAMAAQIHAAIPBgABDycAAQQDAAECBwAHDwEAAQ8nAAEEAwABAgcACQ8LAA==","v":"/wCtAAEBBAABATYAAQEEAAEBDAACAQUAAgEhAAYBCQAFAQUAAgEhAA4BAQABAQIAAgEFAAIBIQAFAQMABgEBAAEBAgACAQUAAgEEAAwBFAABAQQABgEBAAEBAgACAQUAEgEUAAEBBAAGAQEAAQECABQBAQAEARQAAQEEAAYBAQAMAQQADAERAAQBBAAIAQIAAQEBAAUBAQABAQQADAERAAwBAQABAQQACQEGAAIBGQABAQMAAQEDAAYBBQACAQQAAQEHAAIBGQABAQMAAQEEAAEBAgABAQYAAgEEAAEBBwACARkAAQEDAAEBBAABAQIAAQEGAAIBBAABAQcAAgEZAAEBAwABAQQAAQECAAEBBgACAQQAAQEHAAIBGQABAQMAAQEEAAQBBgATARYABQEEAAEBAgABAQcAAQEFAAEBBQABARsABQEEAAEBAgABAQcAAQEFAAEBBQABARsAAQEBAAEBAQABAQQAAQECAAEBBwABAQUAAQEFAAEBBAABARYAKQETAAUBAwAGAQMACwECAAsBEwAFAQMABgEDAAsBAgALARMAAQEBAAEBAQABAQMABgEDAAsBAgALARMADgEDAAsBAgABAQkAAQETAAUBAwABAQQAAQEDAAsBAgALASgAAwE5AAMBOQADATkAAwE5AAMBOQADATkAAwEcAA==","fire":[],"ports":[[53,30,37,48,24]],"doorInfo":[{"cells":[[29,37,48,24,0],[30,37,48,24,0],[31,37,48,24,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[2250,2190]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2250,2190]],"arrivals":[[2190,2190]],"gates":[]}]}},
"133": {"n":"班达斯奈奇的住所","w":30,"h":25,"g":"/w82DwsAEw8LABMPCwATDwsAFA8JABUPCQAVDwkAFg8HABcPBwAaDwEAHQ8BAB0PAQAdDwEAHQ8BAB0PAQAPDw==","v":"/wA2AAsBEwALARMACwETAAsBFAAJARUACQEVAAkBFgAHARcABwEaAAEBHQABAR0AAQEdAAEBHQABAR0AAQEPAA==","fire":[],"ports":[[127,14,24,26,13]],"doorInfo":[{"cells":[[14,24,26,13,2]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[461,15]],"/wA2AAsBEwALARMACwETAAsBFAAJARUAAQEBAAcBFQAJARYABwEXAAcBGgABAR0AAQEdAAEBHQABAR0AAQEdAAEBDwA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[734,704]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,734,704]],"arrivals":[[704,704]],"gates":[]}]}},
"134": {"n":"槌球场","w":40,"h":40,"g":"AgABBCMPAQIDAAEEIw8BAgMAAQQTAAIPAQACDwUABA8CAAECAwABBBYAAg8BAAIPCAABAgMAAQQjAAECAwABBCMAAQIDAAEEAQADDx8AAQIDAAEEHwADDwEAAQIDAAEEIwABAgMAAQQZAAIPCAABAgMAAQQDAAMPEQAGDwIAAg8CAAECAwABBBcAAg8CAAgPAQIDAAEEHQACDwIAAg8BAgMAAQQjAAECAwABBAEAAw8fAAECAwABBAIAAQ8gAAECAwABBCEAAQ8BAAECAwABBAYPFQABDwMAAQ8BAAEPAQABAgMAAQQIDxMAAQ8DAAEPAwABAgQABQgBDAIPGwABAgEAAQQIDxMAAQ8HAAEPAQABAgEAAQQcDwcAAg8BAgEAAQQGAAIPHQABAgEAAQQKAAIPBAACDwQAAg8FAAEPAwABDwMAAQIBAAEEAg8IAAIPAQACDwEAAg8BAAIPAQACDwUAAQ8DAAEPAgABDwECAQABBAIPBAACDwUAAg8EAAIPBQABCgEMCAABDwECAQABBAQABA8SAAECAQQIAAEKAgABBAcPAwABDwkAAQoFCAEAAQQIAAEPAQIBAAEEBw8DAAEPCQAEDwIAAQIBBAIAAQ8BAAEPAwABDwECAQABBAQPAgABDwMAAg8IAAYPAQIBBAMPAQAFDwECAQABBAEPAQACDwIAAg8OAAQPAQIBBAMPAQAFDwECAQABBAYAAg8BAAIPDwABAgEEAw8BAAUPAQIBAAEECQACDw8AAQIBBAIAAQ8BAAEPAQACDwEKAgABBBoAAQIBBAYAAg8BAgIAAQQBAAMPEwABDwIAAQIBBAIPBgABAgIAAQQGAAMPEQABAgEEAg8GAAECAgAOCAEMAgABCg0IAQwBAAEKAwgRAAEEAgABAg0AAQQBAAECFAABBAIAAQINAAEEAQABAhQAAQQCAAECDQABBAEAAQIGAA==","v":"UwATAQIAAQECAAUBBAACAQUAFgECAAEBAgAIAQUAIwEFACMBBQABAQMAHwEFAB8BAwABAQUAIwEFABkBAgAIAQUAAwEDABEBBgACAQIAAgEFABcBAgACAQ0AHQECAAIBBwAjAQUAAQEDAB8BBQACAQEAIAEFACEBAQABAQsAFQEBAAMBAQABAQEAAQENABMBAQADAQEAAwENABsBCwATAQEABwEBAAEBHwAHAQUABgECAB0BAwAKAQIABAECAAQBAgAFAQEAAwEBAAMBBQAIAQIAAQECAAEBAgABAQIAAQECAAUBAQADAQEAAgEGAAQBAgAFAQIABAECAAUBAgAIAQQABAEEABIBAgAIAQsAAwEBAAkBCAAIAQsAAwEBAAkBCAACAQEAAQEBAAMBCAACAQEAAwECAAgBCwABAQkAAQECAAIBAgAOAQkAAQEIAAYBAgABAQIADwEFAAEBCAAJAQIADwECAAIBAQABAQEAAQEGABoBAgAGAQYAAQEDABMBAQACAQQABgEEAAYBAwARAQQABgESAAIBDwABARYAAgEPAAEBFgACAQ8AAQEWAAIBDwABAQcA","fire":[],"ports":[[142,7,2,12,53],[148,16,39,35,3],[36,32,39,20,9]],"doorInfo":[{"cells":[[7,2,12,53,8]],"branch":"","mechanism":"croquet"},{"cells":[[15,39,34,3,0],[16,39,35,3,0]],"branch":""},{"cells":[[32,39,20,9,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[1174,15],[1178,15],[1298,15],[1334,15]],"UwATAQIAAQECAAUBBAACAQUAFgECAAEBAgAIAQUAIwEFACMBBQABAQMAHwEFAB8BAwABAQUAIwEFABkBAgAIAQUAAwEDABEBBgACAQIAAgEFABcBAgACAQ0AHQECAAIBBwAjAQUAAQEDAB8BBQACAQEAIAEFACEBAQABAQsAFQEBAAMBAQABAQEAAQENABMBAQADAQEAAwENABsBCwATAQEABwEBAAEBHwAHAQUABgECAB0BAwAKAQIABAECAAQBAgAFAQEAAwEBAAMBBQAIAQIAAQECAAEBAgABAQIAAQECAAUBAQADAQEAAgEGAAQBAgAFAQIABAECAAUBAgAIAQQABAEEABIBAgAIAQsAAwEBAAkBCAAIAQsAAwEBAAkBCAACAQEAAQEBAAMBCAACAQEAAwECAAEBAQADAQEAAgELAAEBCQABAQIAAgECAA4BCQABAQgABgECAAEBAgAPAQUAAQEIAAkBAgAGAQEACAECAAIBAQABAQEAAQEGAA0BAQAMAQIABgEGAAEBAwATAQEAAgEEAAYBBAAGAQMAEQEEAAYBEgACAQ8AAQEWAAIBDwABARYAAgEPAAEBFgACAQ8AAQEHAA=="]},"controls":[[12,3,"croquet"]],"guideSites":[[23,17,"第一道球门","134/5","从红城二楼东翼进球场，先穿过南部偏右的第一道。"],[15,14,"第二道球门","134/6","转向左上方的第二道。"],[12,10,"第三道球门","134/7","向左上走，穿过西边的第三道。"],[22,8,"第四道球门","134/8","现在横向绕到右上，穿过第四道。"],[16,6,"第五道球门","134/9","转回左上方，穿过第五道。"],[12,3,"第六道球门","134/10","再往左上穿第六道，球场左上角的出口就会打开。"],[32,2,"爱丽丝的回忆","134/27","从红城正门经大厅、二楼东翼进入球场，往最右上角走。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[87,93],[107,111],[132,136],[182,187],[216,217],[252,262],[302,303],[335,343],[412,415],[575,583],[703,709],[789,792],[985,989],[1022,1025],[1029,1032],[1056,1062],[1535,1536],[92,412],[93,133],[107,187],[136,336],[182,342],[217,257],[255,575],[303,703],[709,1029],[792,1552],[985,1025],[1022,1062],[1056,1536]],"seams":[],"caps":[[112,111],[1576,1536],[1592,1552]],"jumps":[],"ordered":[[1552,1512,1472,1432,1392,1352,1312,1272,1232,1192,1152,1112,1072,1032,1031,1030,1029,989,949,909,869,829,789,749,709,708,707,706,705,704,703],[87,88,89,90,91,92,93,133,134,135,136,176,216,217,257,258,259,260,261,262,302,303,343,383,423,463,503,543,583,623,663,703],[1535,1536,1496,1456,1416,1376,1336,1296,1256,1216,1176,1136,1096,1056,1057,1058,1059,1060,1061,1062,1022,1023,1024,1025,985,986,987,988,989,949,909,869,829,789,749,709,708,707,706,705,704,703],[1536,1496,1456,1416,1376,1336,1296,1256,1216,1176,1136,1096,1056,1057,1058,1059,1060,1061,1062,1022,1023,1024,1025,985,986,987,988,989,949,909,869,829,789,749,709,708,707,706,705,704,703],[703,663,623,583,582,581,580,579,578,577,576,575],[575,535,495,455,415,414,413,412],[412,413,414,415,375,335,336,337,338,339,340,341,342],[342,341,340,339,338,337,336,296,256],[256,255,254,253,252,212,172,132]],"fires":[],"sites":[[132,132],[703,703],[575,575],[412,412],[342,342],[256,256],[132,132],[112,111]],"destinations":[[0,87,87],[1,1576,1536],[2,1592,1552]],"arrivals":[[87,87],[1535,1535],[1536,1536],[1552,1552]],"gates":[]}]},"gateNotes":[[23,17,"第1道球门","从下往上依次穿过六道球门。顺序出错要从第一道重新开始。"],[15,14,"第2道球门","从下往上依次穿过六道球门。顺序出错要从第一道重新开始。"],[12,10,"第3道球门","从下往上依次穿过六道球门。顺序出错要从第一道重新开始。"],[22,8,"第4道球门","从下往上依次穿过六道球门。顺序出错要从第一道重新开始。"],[16,6,"第5道球门","从下往上依次穿过六道球门。顺序出错要从第一道重新开始。"]]},
"135": {"n":"红城 · 大厅","w":30,"h":35,"g":"SQ8DABsPAwAaDwUAHA8BAG0PFAAKDxQACg8DAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwIACg8UAAoPAwABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8CAAUPeAAODwIAHA8CABwPAgAcDwIADg8BAAIPAQACDwEAAg8BAAIPAQABDwIAAQ8BAAIPAQACDwEAAg8BAAIPAQAODwIAHA8CAA4PAQABDwIAAQ8CAAEPAgABDwIAAQ8CAAEPAgABDwIAAQ8CAAEPAgABD1sADAgBDAQAAQoMCAwAAQQEAAECGAABBAQAAQIYAAEEBAABAhgAAQQEAAECGAABBAQAAQIMAA==","v":"SQADARsAAwEaAAUBHAABAW0AFAEKABQBCgADAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEBAAIBCgAUAQoAAwEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQACAQUAeAEOAAIBHAACARwAAgEcAAIBHAACARwAAgEcAAIBDgABAQEAAgEBAAIBAQACAQEAAgEBAAIBAQACAQEAAgEBAAIBAQACAQEAWwENAAQBGgAEARoABAEaAAQBGgAEARoABAENAA==","fire":[],"ports":[[36,15,34,11,15],[145,0,27,63,9],[148,29,16,1,8],[148,29,27,1,28],[144,0,16,28,4],[143,14,3,12,14]],"doorInfo":[{"cells":[[13,34,11,15,0],[14,34,11,15,0],[15,34,11,15,0],[16,34,11,15,0]],"branch":""},{"cells":[[0,26,63,9,0],[0,27,63,9,0],[0,28,63,9,0]],"branch":""},{"cells":[[29,14,1,8,0],[29,15,1,8,0],[29,16,1,8,0],[29,17,1,8,0]],"branch":""},{"cells":[[29,26,1,28,0],[29,27,1,28,0],[29,28,1,28,0]],"branch":""},{"cells":[[0,14,28,4,0],[0,15,28,4,0],[0,16,28,4,0],[0,17,28,4,0]],"branch":""},{"cells":[[13,3,12,14,0],[14,3,12,14,0],[15,3,12,14,0]],"branch":"","mechanism":"redCastleBridge"}],"falls":[],"tone":[-34,-34,-34,0],"controls":[[12,3,"redCastleBridge"]],"guideSites":[[12,3,"红城大厅北端拉杆","135/2","在石像鬼走廊向左走，走南侧入口回到红城大厅北端高台，经「左边有拉杆哟。」助言调查左侧 (12, 3) 拉杆并选「是」。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[132,134],[481,508],[811,838],[1004,1005],[451,481],[478,508],[494,1004]],"seams":[],"caps":[[102,132],[104,134],[480,481],[509,508],[810,811],[839,838],[1035,1005]],"jumps":[],"fires":[],"sites":[[102,132],[102,132]],"destinations":[[0,1035,1005],[1,810,811],[2,509,508],[3,839,838],[4,480,481],[5,104,134]],"arrivals":[[134,134],[451,451],[478,478],[811,811],[838,838],[1004,1004]],"gates":[]}]},"gateNotes":[[15,7,"大厅捷径桥","初访时此处断开，无法从大厅直接北上石像鬼走廊。经二楼东翼、槌球场与石像鬼走廊绕回北端高台拉下 (12, 3) 拉杆后，此处纵桥接通。",[135,12,3]]]},
"136": {"n":"大大房间","w":66,"h":90,"g":"AQABBD4PAQICAAEEPg8BAgIAAQQ+DwECAgABBD4PAQICAAEEPg8BAgIAAQQ+DwECAgABBD4PAQICAAEEDg8BAAEPAQAtDwECAgABBAcPBQAyDwECAgABBD4PAQICAAEEEA8EACoPAQICAAEEFg8CAAkPBAAZDwECAgABBBYPAgALDwEAGg8BAgIAAQQ+DwECAgABBD4PAQICAAEEHQ8EAB0PAQICAAEENQAJDwECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQEDzYABA8BAgIAAQQEDzYABA8BAgIAAQQEDxcABg8ZAAQPAQICAAEEBA8XAAYPGQAEDwECAgABBAQPFwAGDxkABA8BAgIAAQQEDxcABg8ZAAQPAQICAAEEBA8XAAYPGQAEDwECAgABBAQPFwAGDxkABA8BAgIAAQQEDxcABg8ZAAQPAQICAAEEBA8XAAYPGQAEDwECAgABBAQPNgAEDwECAgABBAQPNgAEDwECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQICAAEEPgABAgIAAQQ+AAECAgABBD4AAQIDABoIAQwIAAEKGggeAAEECAABAjgAAQQIAAECOAABBAgAAQI4AAEECAABAjgAAQQIAAECOAABBAgAAQI4AAEECAABAjgAAQQIAAECOAABBAgAAQI4AAEECAABAjkACAhfAA==","v":"/wD/AP8A/wABAAQBIQA1AQ0APgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BCAA2AQwANgEMABcBBgAZAQwAFwEGABkBDAAXAQYAGQEMABcBBgAZAQwAFwEGABkBDAAXAQYAGQEMABcBBgAZAQwAFwEGABkBDAA2AQwANgEIAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BBAA+AQQAPgEEAD4BHwAIAToACAE6AAgBOgAIAToACAE6AAgBOgAIAToACAE6AAgBOgAIAToACAGhAA==","fire":[],"ports":[[37,32,15,6,7]],"doorInfo":[{"cells":[[30,15,6,7,2],[31,15,6,7,2],[32,15,6,7,2],[33,15,6,7,2],[34,15,6,7,2]],"branch":""}],"falls":[{"k":"safe","p":[[30,15],[31,15],[32,15],[33,15],[34,15]],"t":[37,6,7]}],"tone":[-34,-34,-34,0],"inlets":[{"points":[[31,50]],"sources":[[54,10,11]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1084,1088],[3328,3331],[1084,3328]],"seams":[],"caps":[[1022,1088]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1022,1088]],"arrivals":[[3331,3331]],"gates":[]}]}},
"137": {"n":"女王之间","w":21,"h":33,"g":"WA8BCgsIAQwIDwEGCw8BBggPAQYLDwEGCA8BBgsPAQYHDwEKAQQBDwMAAw8DAAEPAQIBDAYPAQYCDwMAAw8DAAIPAQYGDwEGDQ8BBgYPAQYCDwMAAw8DAAIPAQYGDwEGAQ8EAAMPBAABDwEGBg8BBgEPCwABDwEGBg8BBgUPAwAFDwEGBg8BBgUPAwAFDwEGBg8BBgUPAwAFDwEGBg8BBgUPAwAFDwEGBg8BBg0AAQYGDwEGAQ8LAAEPAQYGDwEGAQ8LAAEPAQYGDwEGDQABBgYPAQYNAAEGBg8BBg0AAQYGDwEGAQ8LAAEPAQYGDwEGAQ8LAAEPAQYGDwEGDQABBgYPAQYNAAEGBg8BAgQIAQwDAAEKBAgBBAsPAQYDAAEGEA8BBgMAAQYQDwEGAwABBhAPAQYDAAEGCA8=","v":"7QADAQMAAwELAAQBAwAEAQoACwEOAAMBEgADARIAAwESAAMBDQANAQkACwEKAAsBCQANAQgADQEIAA0BCQALAQoACwEJAA0BCAANAQ0AAwESAAMBEgADARIAAwESAAMBCQA=","fire":[],"ports":[[143,10,32,12,8],[26,10,14,16,2]],"doorInfo":[{"cells":[[9,32,12,8,0],[10,32,12,8,0],[11,32,12,8,0]],"branch":""},{"cells":[[10,14,16,2,2]],"branch":"","storyTransfer":true,"condition":"对话选择「你还有应该回去的地方吧」","label":"剧情移动 → 叹息的海边"}],"falls":[],"tone":[-34,-34,-34,0],"portRules":{"26/10/14":["clear","返回海边的剧情"]},"landmarks":[[10,12,"女王所在处"]],"walkways":{"bands":{"0":0,"1":0,"31":1,"71":1,"100":1},"variants":[{"lines":[[282,283],[366,367],[282,366],[367,661]],"seams":[],"caps":[[262,283],[682,661]],"jumps":[],"fires":[],"sites":[[262,283]],"destinations":[[0,682,661]],"arrivals":[[661,661]],"gates":[]},{"lines":[[282,283],[366,367],[282,366],[367,661]],"seams":[],"caps":[[262,283],[304,283],[682,661]],"jumps":[],"fires":[],"sites":[[262,283]],"destinations":[[0,682,661],[1,304,283]],"arrivals":[[661,661]],"gates":[]}]}},
"138": {"n":"宝物库","w":30,"h":30,"g":"/w9wDwEKDQgBDA8PAQYEDwQAAQ8EAAEGDw8BBg0PAQYPDwEGAgACDwEAAw8DAAIPAQYPDwEGBQADDwUAAQYPDwEGAQ8LAAEPAQYPDwEGAQ8LAAEPAQYPDwEGAgACDwkAAQYPDwEGAgACDwkAAQYPDwEGAQ8BAAIPCAABDwEGDw8BBgEPAQACDwgAAQ8BBg8PAQYNAAEGDw8BAgUIAQwBAAEKBQgBBBUPAQYBAAEGGw8BBgEAAQYbDwEGAQABBhsPAQYBAAEGGw8BBgEAAQYODw==","v":"/wDLAAIBAgABAQMAAwETAAUBAwAFARIACwETAAsBEgACAQIACQERAAIBAgAJARIAAQECAAgBEwABAQIACAESAA0BFwABAR0AAQEdAAEBHQABAR0AAQEdAAEBDwA=","fire":[],"ports":[[148,14,29,13,26]],"doorInfo":[{"cells":[[14,29,13,26,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[884,854]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,884,854]],"arrivals":[[854,854]],"gates":[]}]}},
"139": {"n":"深海","w":75,"h":135,"g":"kQ8BAEkPAQBKDwEAHA8BAAYPAQAlDwMAAQ8BABcPAwAEDwcAAQ8BAAEPAQAYDwsAFA8DAAEPAwABDwIAAQ8DAAMPAwAWDw4ADw8SAAQPAgAVDw0ADg8BAAUPAgABDxUAEQ8OAAsPAgADDwEABA8FAAMPBAABDwkAAQ8BAA0PEQAHDwIAAg8BAAcPBwADDwEAAQ8FAAEPCQAMDxAABw8BAAEPAQAEDwEABw8DAAEPFQALDxAACQ8EAAIPAQAHDwYAAw8BAAMPAgACDwgACQ8SAAkPBAAEDwIABA8FAAoPCwAEDxMAAg8BAAsPAgAGDwEAAw8EAAsPCwAFDxIADg8CAAQPAwADDwQADA8BAAEPCAAGDxAABQ8BAAcPBQADDwgAAQ8CAAsPBgADDwIABQ8NABEPBgAEDwQAAw8CAAoPBgADDwIABg8HAAEPAgAUDwkACA8CAAoPAgABDwcABg8HABgPCgAHDwIACQ8LAAUPAQADDwMAGQ8DAAEPBQAIDwIACA8JAAsPBAAKDwEADQ8IAAoPAgAGDwoACA8IABcPCAADDwUAAw8BAAUPCwACDwIABA8JABYPDAADDwwAAQ8GAAEPAQABDwIABg8LABMPAQACDwUAFA8HAAIPAgAHDw0AEA8FAAEPAgAVDwQAAw8GAAUPAQAJDwMADw8JAAkPAgAJDwMAAw8HAAUPAgABDwEABw8DAA8PCAAIDwMACQ8DAAIPBwAFDwMAAQ8BAAgPAgAPDwkABg8DAAoPAwACDwYABQ8JAAYPAgAODwoABA8CAAsPDAADDw0AFA8BAAEPCQACDwIACw8BAAEPBgACDxIAFQ8PAAoPIAASDwMAAw8DAAIPAwAJDwQAAg8CAAQPEQAWDwQAAw8IAAcPCgAEDxAAAg8CABIPEgAEDyQAEQ8SAAQPBAAFDwQAAg8CAAEPEgATDwYAAg8IAA0PCAABDwkAAQ8HABgPDQAMDwgAAg8CAAEPBQAGDwEAHQ8JAAkPCwAHDwEAJA8HAAQPAQAEDwsALQ8BAAEPCAAIDwkAFw8DABUPCgACDwIAAQ8BAAQPBQATDw4AEQ8KAB8PEAAPDwYAAg8IABsPEgANDwYAAg8HAAEOAgAIDwEAAw8BAAwPDQADDwQADA8CAAQPCQABDwEABg8DAAMPAgABDwIAAQ8BAAYPBAABDwkAAw8CABMPBgACDwMAAw8HAAMPCQACDwsAAQ8MAAwPAgACDwkAAw8UAAIPBAABDwcAAw8IAA4PAgACDwEAAQ4GAAMPFQACDwEAAw8KAAEPCAAODwEAAQ8DAAEPBQACDwYAAQ8BAAEPBAABDwIAAQ8GAAIPAQADDwoABA8FAA4PFQABDwMAAw8BAAEPBwABDw4ABQ8EAA4PFwAGDwgAAQ8IAAMPBgATDwEAAQ8TAAUPAgAGDw0AAw8IABIPAgABDwMAAw8CAAEOAgABDwEABQ8FAAsPBgABDwYAAg8CABQPBwADDwIAAQ8DAAYPAQABDwMAAQ8BAAIPAgABDwMAAg8RABIPAwABDwIAAQ8IAAgPBwADDwIAAw8BAAIPBgAFDwYAEQ8NAAsPBwABDwMAAw8GAAIPAwAFDwUAEg8FAAEPBAAODwUAAg8KAAwPBQATDwEAAQ8EABMPDQAFDwEACA8EACIPAgAKDwcAEg8DACEPCAAIDwMAFg8DAB8PCQAIDwEACg8CAAwPAQAhDwoABg8BAAcPBAAxDwEAAw8GAAQPAQAEDwUAOQ8FAAMPAQACDwUAPA8MAEAPAgABDwUAAQ8CAEEPCQABDwEAPw8DAAEPCAA9DwIAAQ8HAAEPAQA/DwsAQg8HAEQPBwBFDwUASA8CAEkPAgBJDwIASA8CAEkPAgBJDwIASg8CAEkPAgBJDwIASQ8CAEkPAQBKDwEASg8BAEoPAgBKDwEASg8BAEkPAgBJDwIASQ8CAEoPAQBKDwEASg8BAEoPAQBKDwEASQ8CAEkPAQBKDwEASg8BAEoPAQBKDwEASg8BAEoPAgBKDwEASg8BAEoPAQBJDwIASQ8BAEoPAQBKDwEASg8BAEoPAQBJDwIASA8CAEgPAgBJDwEASg8CAEoPAwBKDwEASg8BAEoPAQBKDwEASg8BAP8P/w/JDw==","v":"2wABAUoAAQEcAAEBBgABASUAAwEBAAEBFwADAQQABwEBAAEBAQABARgACwEUAAMBAQADAQEAAgEBAAMBAwADARYADgEPABIBBAACARUADQEUAAIBAQAVAREADgEVAAUBAwAEAQEACQEBAAEBDQARAQcAAgEKAAcBAwABAQEABQEBAAkBDAAQAQkAAQEMAAMBAQAVAQsAEAEJAAQBCgAGAQMAAQEDAAIBAgAIAQkAEgEJAAQBCgAFAQoACwEEABMBAgABAQsAAgEGAAEBAwAEAQsACwEFABIBDgACAQQAAwEDAAQBDAABAQEACAEGABABDQAFAQMACAEBAAIBCwAGAQMAAgEFAA0BEQAGAQQABAEDAAIBCgAGAQMAAgEGAAcBAQACARQACQEIAAIBCgACAQEABwEGAAcBGAAKAQcAAgEJAAsBBQABAQMAAwEZAAMBAQAFAQgAAgEIAAkBCwAEARgACAEKAAIBBgAKAQgACAEXAAgBAwAFAQMAAQEFAAsBAgACAQQACQEWAAwBAwAMAQEABgEBAAEBAQACAQYACwETAAEBAgAFARQABwECAAIBBwANARAABQEBAAIBFQAEAQMABgEFAAEBCQADAQ8ACQEJAAIBCQADAQMABwEFAAIBAQABAQcAAwEPAAgBCAADAQkAAwECAAcBBQADAQEAAQEIAAIBDwAJAQYAAwEKAAMBAgAGAQUACQEGAAIBDgAKAQQAAgELAAwBAwANARQAAQEBAAkBAgACAQsAAQEBAAYBAgASARUADwEKACABEgADAQMAAwECAAMBCQAEAQIAAgEEABEBFgAEAQMACAEHAAoBBAAQAQIAAgESABIBBAAkAREAEgEEAAQBBQAEAQIAAgEBABIBEwAGAQIACAENAAgBAQAJAQEABwEYAA0BDAAIAQIAAgEBAAUBBgABAR0ACQEJAAsBBwABASQABwEJAAsBLQABAQEACAEIAAkBFwADARUACgEKAAUBEwAOAREACgEfABABDwAGAQIACAEbABIBDQAGAQIABwEBAAIBDAABAQwADQEDAAQBDAACAQQACQEBAAEBBgADAQMAAgEBAAIBAQABAQYABAEBAAkBAwACARMABgECAAMBAwAHAQMACQECAAsBAQAMAQwAAgECAAkBAwAUAQIABAEBAAcBAwAIAQ4AAgECAAEBAQAGAQMAFQECAAEBAwAKAQEACAEOAAEBAQADAQEABQECAAYBAQABAQEABAEBAAIBAQAGAQIAAQEDAAoBBAAFAQ4AFQEBAAMBAwABAQEABwEBAA4BBQAEAQ4AFwEGAAgBAQAIAQMABgEVABMBBQACAQYADQEDAAgBEgACAQEAAwEDAAIBAQACAQEAAQEFAAUBCwAGAQEABgECAAIBFAAHAQMAAgEBAAMBBgABAQEAAwEBAAEBAgACAQYAEQESAAMBAQACAQEACAEIAAcBAwACAQMAAQECAAYBBQAGAREADQELAAcBAQADAQMABgECAAMBBQAFARIABQEBAAQBDgAFAQIACgEMAAUBEwABAQEABAETAA0BDgAEASIAAgEKAAcBEgADASEACAEIAAMBFgADAR8ACQEIAAEBCgACAQwAAQEhAAoBBgABAQcABAExAAEBAwAGAQQAAQEEAAUBOQAFAQMAAQECAAUBPAAMAUAAAgEBAAUBAQACAUEACQEBAAEBPwADAQEACAE9AAIBAQAHAQEAAQE/AAsBQgAHAUQABwFFAAUBSAACAUkAAgFJAAIBSAACAUkAAgFJAAIBSgACAUkAAgFJAAIBSQACAUkAAQFKAAEBSgABAUoAAgFKAAEBSgABAUkAAgFJAAIBSQACAUoAAQFKAAEBSgABAUoAAQFKAAEBSQACAUkAAQFKAAEBSgABAUoAAQFKAAEBSgABAUoAAgFKAAEBSgABAUoAAQFJAAIBSQABAUoAAQFKAAEBSgABAUoAAQFJAAIBSAACAUgAAgFJAAEBSgACAUoAAwFKAAEBSgABAUoAAQFKAAEBSgABAf8A/wDJAA==","fire":[],"ports":[[15,72,4,15,29],[141,38,126,12,35]],"doorInfo":[{"cells":[[72,4,15,29,8]],"branch":""},{"cells":[[38,126,12,35,8]],"branch":""}],"falls":[],"tone":[-110,-110,38,0],"landmarks":[[38,124,"深海尽头的助言"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[438,447],[511,513],[585,586],[659,660],[731,734],[1670,1674],[1684,1690],[1741,1745],[1749,1759],[1966,1967],[2080,2081],[2117,2118],[2154,2155],[2215,2223],[2227,2229],[2298,2302],[3543,3544],[3624,3644],[3697,3699],[3769,3772],[3869,3870],[3945,3948],[4245,4248],[4316,4320],[4914,4916],[5213,5214],[6563,6564],[7388,7389],[7913,7914],[8213,8214],[8662,8663],[8736,8737],[8810,8811],[8960,8961],[9036,9038],[438,513],[511,586],[585,660],[659,734],[731,2081],[1670,1745],[1674,1749],[1684,1759],[1690,2215],[1741,1966],[1967,2117],[2080,2155],[2118,3543],[2154,2229],[2223,2298],[2227,2302],[3544,3769],[3624,3699],[3644,3869],[3697,3772],[3870,3945],[3948,4248],[4245,4320],[4316,4916],[4914,5214],[5213,6563],[6564,7389],[7388,7913],[7914,8214],[8213,8663],[8662,8737],[8736,8811],[8810,8960],[8961,9036],[9038,9413]],"seams":[],"caps":[[372,447],[9488,9413]],"jumps":[],"fires":[],"sites":[[9338,9338]],"destinations":[[0,372,447],[1,9488,9413]],"arrivals":[[447,447],[9413,9413]],"gates":[]}]}},
"140": {"n":"腐死海 · 乌贼岔路的尽头","w":24,"h":20,"g":"AQQCDwECAQQLDwECAQABBAIPAQYCDwEEAg8BAgEECw8BAgEAAQQCDwEGAg8BAAYPAQIIDwEACg8BAgQPAQQIDwEACg8BBBYPAQQFDwgAAw8BAgUPAQACDwEAAQ8BAAEPCgACDwECAg8BAAIPAQQOAAEPAQADDwEAAg8BBAIPCwABDwQAAQIBAAIPAQQCDw8AAg8BAgEAAQ8BAAEEAg8QAAEPAQIBDwEAAg8DAAIPDAABDwEKAQ8DAAEEAwABDwwAAQoBCAEPAgACDwEAAQ8MAAIPAQoDAAEPAQABCAMAAQ8BCAEMCgABDwECAg8GAAEPAQABDwEAAQwBDwkAAQICAAYPAwABDwEAAQ8HAAEKAQgCAAEPAQQDDwkAAQgBDAEAAQoCCAIAAg8BBA8PAQAMDwIIAQ8BCAEPAQgBDwEIAQ8BCAEMAQABCgcPAQgCDwEI","v":"gQAIAQwAAQEBAAEBAQAKAQkADgEBAAEBCQALAQEABAEHAA8BCQAQAQYAAwECAAwBBwADAQEADAEJAAwBDQAMAQsAAQEBAAIBAQAJAQkAAwEBAAEBAQAHAQkADAEXAAEBFwABAQwA","fire":[],"ports":[[118,11,19,5,1]],"doorInfo":[{"cells":[[11,19,5,1,0]],"branch":""}],"falls":[],"tone":[-34,-34,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[467,443]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,467,443]],"arrivals":[[443,443]],"gates":[]}]}},
"141": {"n":"深海 · 尽头","w":25,"h":40,"g":"DA8BABgPAQAYDwEAGA8BABgPAQAYDwEAFw8DABMPAQABDwUAEQ8JAAEPAQANDwEAAQ8CAAEPBwANDwIAAQ8GAAEPBAALDwMAAQ8GAAEPAQABDwEACg8BAAEPDAAMDwIAAQ8GAAEPAQABDwIACw8BAAEPCgAQDwEAAQ8GABIPBQAVDwQAFQ8DABcPAQAYDwEAFw8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABMPBwASDwkADw8KAA8PCwAODwwADA8MAA0PDAAODwsADg8BAAEPCAARDwYAFw8BACQP","v":"DAABARgAAQEYAAEBGAABARgAAQEYAAEBFwADARMAAQEBAAUBEQAJAQEAAQENAAEBAQACAQEABwENAAIBAQAGAQEABAELAAMBAQAGAQEAAQEBAAEBDAAMAQwAAgEBAAYBAQABAQEAAgELAAEBAQAKARAAAQEBAAYBEgAFARUABAEVAAMBFwABARgAAQEXAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBEwAHARIACQEPAAoBDwALAQ4ADAEMAAwBDQAMAQ4ACwEOAAEBAQAIAREABgEXAAEBJAA=","fire":[[12,33]],"ports":[[139,12,36,38,125],[196,12,0,12,18]],"doorInfo":[{"cells":[[12,36,38,125,8]],"branch":""},{"cells":[[12,0,12,18,8]],"branch":""}],"falls":[],"tone":[-110,-110,38,0],"landmarks":[[12,19,"深海尽头"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[811,812],[861,862],[37,812],[811,861],[862,887]],"seams":[],"caps":[[12,37],[837,812],[912,887]],"jumps":[],"fires":[[837,812]],"sites":[[487,487]],"destinations":[[0,912,887],[1,12,37]],"arrivals":[[37,37],[887,887]],"gates":[512]}]},"gateNotes":[[12,20,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"142": {"n":"柱间过道","w":25,"h":55,"g":"CwABBAEAAQINAAEECQ8BAAkPAQIEAAEECQ8BAAkPAQIEAAEEBwABDwMAAQ8HAAECBAABBBMAAQIEAAEECAABDwEAAQ8IAAECBAABBBMAAQIEAAEEEwABAgIAAggBDAgPAwAIDwEKAggCAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEECA8DAAgPAQIEAAEEEwABAgQAAQQTAAECBAABBAgAAQ8BAAEPCAABAgUACAgBDAEAAQoICAMA","v":"DAABARgAAQEYAAEBDwAHAQEAAwEBAAcBBgATAQYACAEBAAEBAQAIAQYAEwEGABMBDgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADAQ4AEwEGABMBBgAIAQEAAQEBAAgBDwABAQwA","fire":[],"ports":[[134,12,54,7,2],[143,12,0,32,23]],"doorInfo":[{"cells":[[12,54,7,2,0]],"branch":""},{"cells":[[12,0,32,23,0]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[105,15]],"DAABARgAAQEYAAEBDwAHAQEAAwEBAAcBBgACAQEAEAEGAAgBAQABAQEACAEGABMBBgATAQ4AAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEOABMBBgATAQYACAEBAAEBAQAIAQ8AAQEMAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[37,1337]],"seams":[],"caps":[[12,37],[1362,1337]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1362,1337],[1,12,37]],"arrivals":[[37,37],[1337,1337]],"gates":[]}]}},
"143": {"n":"红城 · 石像鬼走廊","w":40,"h":25,"g":"KAABBCYPAQIBBCYPAQIBBAIPAgABDwIACQ8CAAEPAgABDwIAAQ8CAAEPAgABDwIAAQ8CAAIPAQIBBAIPAgABDwIAAw8DAAMPAgABDwIAAQ8CAAEPAgABDwIAAQ8CAAEPAgACDwECAQQKDwMAGQ8BAgEECg8DABkPAQIBBAEAAQ8CAAEPAgABDwcAAQ8CAAEPAgABDwIAAQ8CAAEPAgABDwIAAQ8CAAEPAQABAgEEAQ8kAAEPAQIBBAEPJAABDwECAQQmAAECAQQBDyQAAQ8BAgEEAQ8kAAEPAQIBAAkIAQwDAAEKDggBDAECAwABBAEKAwgBAAoPAQYDAAEGDg8BBgECAwABBAEGDg8BBgMAAQYODwEGAQIDAAEEAQYODwECAwgBBA4PAQYBAgMAAQQBBiEPAQYBAgMAAQQBBiEPAQYBAgMAAQQBBiEPAQYBAgMAAQQBBiEPAQYBAgMAAQQBBiEPAQIBCAEMAQABCgEIAQQjDwEGAQABBiUPAQYBAAEGJQ8BBgEAAQYGDw==","v":"qwADASUAAwElAAMBHQACAQEAAgEBAAcBAQACAQEAAgEBAAIBAQACAQEAAgEBAAIBAQACAQUAJAEEACQBAwAmAQMAJAEEACQBDQADARAABQEQAAMBEAAFARAAAwEQAAUBIwAFASMABQEjAAUBIwAFASMABQElAAEBJwABAScAAQEnAAEBBwA=","fire":[],"ports":[[142,32,24,12,1],[135,12,15,14,4],[137,12,6,10,31]],"doorInfo":[{"cells":[[32,24,12,1,0]],"branch":""},{"cells":[[11,15,14,4,0],[12,15,14,4,0],[13,15,14,4,0]],"branch":""},{"cells":[[11,6,10,31,0],[12,6,10,31,0],[13,6,10,31,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[355,15],[396,15],[475,15]],"qwADASUAAwElAAMBHQACAQEAAgEBAAcBAQACAQEAAgEBAAIBAQACAQEAAgEBAAIBAQACAQUAIQEBAAIBBAAiAQEAAQEDACYBAwAhAQEAAgEEACQBDQADARAABQEQAAMBEAAFARAAAwEQAAUBIwAFASMABQEjAAUBIwAFASMABQElAAEBJwABAScAAQEnAAEBBwA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[492,512],[292,572],[512,952]],"seams":[],"caps":[[252,292],[612,572],[992,952]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,992,952],[1,612,572],[2,252,292]],"arrivals":[[332,332],[572,572],[952,952]],"gates":[292]}]},"gateNotes":[[12,7,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"144": {"n":"裁判所","w":30,"h":30,"g":"Aw8BBgIPDwAMDwEGAg8PAAwPAQYCAA8PCQADDwEGGgADDwEGBAABDwwAAQ8IAAMPAQYBAAQPCQAEDwgAAwgBBAYPAgACDwIACQ8CAA0PAQIBBAIPAgAJDwIAAQoCCAoPAQIBBAMPAQAJDwIAAQYMDwECAQQNDwIAAQYMDwECAQQNDwIAAQYCDwoAAQIBBAEAAQ8CAAEPAwAFDwIAAQYCDxQAAg8FAAEGAg8UAAYPAQoBBAIPBQgBDAMPBAAEDwMABg8BBggPAQYDDwUAAggHAAMPAQYIDwEGAw8EAAEPAgABDwYAAw8BBggPAQYDDwQAAQ8CAAEPBgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBgMPDgADDwEGCA8BBhQAAQYIDwEGFAABBggPAQIHCAEMAgABCgkIAQQQDwEGAgABBhoPAQYCAAEGDQ8=","v":"QAACAQ8ACQEEABoBBAAEAQEADAEBAAgBBAABAQQACQEEAAgBCgACAQIAAgEJAAIBDQACAQIAAgEJAAIBDQACAQMAAQEJAAIBDQACAQ0AAgENAAIBDQACAQMADQEBAAIBAQADAQUAAgEDABQBAgAFAQMAFAETAAQBBAADARMADgEQAAQBAQACAQEABgEQAAQBAQACAQEABgEQAA4BEAAOARAADgEQAA4BEAAOARAADgEQAA4BDQAUAQoAFAESAAIBHAACARwAAgEOAA==","fire":[],"ports":[[145,15,29,33,3],[135,29,4,1,15],[147,0,12,68,52]],"doorInfo":[{"cells":[[14,29,33,3,0],[15,29,33,3,0]],"branch":""},{"cells":[[29,2,1,15,0],[29,3,1,15,0],[29,4,1,15,0],[29,5,1,15,0]],"branch":""},{"cells":[[0,11,68,52,0],[0,12,68,52,0],[0,13,68,52,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[101,118],[361,372],[552,554],[854,855],[101,371],[118,148],[372,552],[554,854]],"seams":[],"caps":[[149,148],[360,361],[885,855]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,885,855],[1,149,148],[2,360,361]],"arrivals":[[148,148],[361,361],[854,854]],"gates":[]}]}},
"145": {"n":"红城 · 裁判所侧廊","w":65,"h":26,"g":"Hw8BBgMPAQY7DwEKAQQDDwECAQwsDwEKBwgBDAUPAQYFDwEGLA8BBgcPAQYFDwEGAQ8DAAEPAQIcCBAPAQYHDwEGBQ8BBgUAAQ8FAAMPAQIBBA8PAgARDwEGBwABBgUPAQYFAAEPBQADDwECAQQiDwEGAwABDwMAAQYFDwEGBQAJDwECAQQiDwEGBwABBgUPAQYMAAIPAQgBAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwMAEA8BAgIIAQwBAAEKAggBBAUPAQYiABMPAQYBAAEGCA8BAgoIAQwCAAQPEQAODwEKBAgBBAEAAQIICAEAAQQJDwEGAwABAgEEEgAODwEGAQ8BAAMPAQACDwEABQ8BAAEPAQYJDwEGAwABAgEEBAABCg0IDg8BBgEABA8BAAoPAQYJDwEGAwABAgEEBAABBhsPAQYEDwIABQ8BAAMPAQABBgkPAQYDAAECAQQBDwIAAQ8BBhEPAQoJCAEEEAABAgkIAQADCAEAAQQEAAEGEQ8BBgoPAgABCgEIAQwFAAEKAQgBDBIAAQ8EAAEGEQ8BBgoPAgABAgEAAQQBDwMAAQ8BAgEAAQQSAAEPBAABBhEPAQYMAAECAQABBAUAAQIBAAEEAwARDwIAAQ8BBhEPAQYDAAEKBQgBDAIAAQ8BAAIPAwACDwEAAQ8XAAEGEQ8BAgMIAQQFDwEGAgADDwUAAw8XAAEGGw8BBgsAAQ8EAAEOEwABBhsPAQYQAAECEwgBBBsPAQIQCAEE5A8=","v":"HwABAQMAAQE7AAIBAwACASwACQEFAAEBBQABASwAAQEHAAEBBQABAQEAAwEBAB0BEAABAQcAAQEFAAYBAQAFAQMAAgEPAAIBEQAJAQUABgEBAAUBAwACASIABAEBAAQBBQAGAQkAAgEiAAkBBQANAQIAAgEBAAEBAQABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQADARAACQEFACMBEwADAQgADgEEABEBDgASAQkAGAEOAAEBAQABAQMAAQECAAEBBQABAQEAAQEJABgBDgABAQUAAQEKAAEBCQALARsAAQEEAAIBBQABAQMAAgEJAAYBAQACAQEAAQERADABEQABAQoAAgEDAAUBAwASAQEABQERAAEBCgACAQQAAwEEABIBAQAFAREADQEDAAUBAwADAREAAgEBAAEBEQANAQQAAwEEABgBEQAFAQUAAwEDAAUBAwAYARsADAEBABkBGwAmARsAEgHkAA==","fire":[],"ports":[[135,64,9,1,27],[144,33,2,14,28]],"doorInfo":[{"cells":[[64,7,1,27,0],[64,8,1,27,0],[64,9,1,27,0],[64,10,1,27,0]],"branch":""},{"cells":[[33,2,14,28,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[228,229],[294,295],[490,497],[562,583],[229,294],[295,490],[497,562],[583,648]],"seams":[],"caps":[[163,228],[649,648]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,649,648],[1,163,228]],"arrivals":[[228,228],[648,648]],"gates":[]}]}},
"146": {"n":"卡罗尔川 · 河道支路","w":22,"h":25,"g":"Ww8BCg8IAQw3DwcACQ8BAAQPBwAEDwEACw8HAAkPAQAEDwcABA8BAAsPBQAQDwcABA8BAAYPAQAEDwUABA8BAA0PBQACDwEACA8BAAQPBQANDwEABA8FAAIPAQANDwUADQ8BAAQPBQACDwIADQ8MAAoPCQAMDwkADQ8HADIP","v":"owAHAQ4ABwEQAAcBDgAHARAABQEQAAcBEAAFARIABQEQAAUBEgAFARAABQESAAUBAgACAQ0ADAEKAAkBDAAJAQ0ABwEyAA==","fire":[],"ports":[[31,21,19,1,67]],"doorInfo":[{"cells":[[21,19,1,67,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[439,438]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,439,438]],"arrivals":[[438,438]],"gates":[]}]}},
"147": {"n":"处刑场","w":70,"h":70,"g":"/wD/AP8A/wC7AAEEIw8BAiEAAQQjDwECIQABBCMPAQIhAAEEIwANDwECFAABBCMADQ8BAhQAAQQjAA0PAQIUAAEEMAABAhQAAQQwAAECFAABBDAAAQIVABUIAQwBAAEKGAgrAAEEAQABAkMAAQQBAAECQwABBAEAAQJDAAEEAQABAiUAAQQeDwEADQ8BAhgAAQQeDwEADQ8BAhgAAQQsAAECGAABBCwAAQIYAAEELAABAhgAAQQDAAEKCQgBDAIAAQoNCAEMAgABCgYIAQwDAAECGAABBAMAAQIJAAEEAgABAg0AAQQCAAECBgABBAMAAQIYAAEEAwABAgkAAQQCAAECDQABBAIAAQIGAAEEAwABDwECFwABBAMAAQIKAAIIDwACCAcAAQQDAAEPAQIXAAEEAwABAiQAAQQEAAECFwABBAMAAQIkAAEEAwABChgAAQQDAAECJAABBAMAAQIYAAEEAwABAiQAAQQDAAECGAABBAMAAQIkAAEEAwABAhgAAQQDAAMPAQIhAAEEAwABAhgAAQQDAAMPAQIhAAEEAwABAhgAAQQGAAECIQABBAMAAQIYAAEEBgABAiEAAQQDAAECGAABBAMAAQoCCCIAAQQDAAEGDw8JAAEEAwABAiQAAQQDAAEGDw8JAAEEAwABAiQAAQQDAAEPGAABBAMAAQIkAAEEAwABDxgAAQQDAAECJAABBBwAAQQDAAECJAABBAMAAQoPCAkAAQQDAAECCAABBAIPAQIPAAEEAg8BAgUAAQQDAAECGAABBAMAAQIIAAEEAg8BAg8AAQQCDwECBQABBAMAAQIYAAEEAwABAggAAQQCAAECDwABBAEPAQABAgUAAQQDAAECGAABBAMACg8CABIPAQAHDwMAAQIYAAEEAwAKDwIAEQ8CAAcPAwABAhgAAQQsAAECGAABBCwAAQIYAAEELAABAhkALAj/ALUA","v":"/wD/AP8A/wD/AI8AIwEjACMBIwAjASMAMAEWADABFgAwASwAAQFFAAEBRQABAUUAAQFFAAEBRQABAUUAAQEnACwBGgAsARoALAEaAAMBCwACAQ8AAgEIAAMBGgADAQsAAgEPAAIBCAADARoAAwELAAIBDwACAQgAAwEaAAMBJgADARoAAwEmAAQBGQADASYAAwEaAAMBJgADARoAAwEmAAMBGgADASYAAwEaAAMBJgADARoAAwEmAAMBGgAGASMAAwEaAAYBIwADARoAAwEmAAMBGgADASYAAwEaAAMBJgADAQEADwEKAAMBJgADAQEADwEKAAMBJgATAQoAAwEmAAMBGgADASYAAwEaAAMBJgADARoAAwEKAAIBEgABAQcAAwEaAAMBCgACARIAAQEHAAMBGgADAQoAAgERAAIBBwADARoALAEaACwBGgAsAf8A+wA=","fire":[],"ports":[[144,69,52,1,12],[183,54,40,9,9]],"doorInfo":[{"cells":[[69,51,1,12,0],[69,52,1,12,0],[69,53,1,12,0]],"branch":""},{"cells":[[54,40,9,9,6]],"branch":"","condition":"击败刽子手前，选择拉动拉杆"}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[1489,15]],"/wD/AP8A/wD/AI8AIwEjAAEBAQAhASMAIwEjADABFgAwARYAMAEsAAEBRQABAUUAAQFFAAEBRQABAUUAAQFFAAEBJwAsARoALAEaACwBGgADAQsAAgEPAAIBCAADARoAAwELAAIBDwACAQgAAwEaAAMBCwACAQ8AAgEIAAMBGgADASYAAwEaAAMBJgAEARkAAwEmAAMBGgADASYAAwEaAAMBJgADARoAAwEmAAMBGgADASYAAwEaAAMBJgADARoABgEjAAMBGgAGASMAAwEaAAMBJgADARoAAwEmAAMBGgADASYAAwEBAA8BCgADASYAAwEBAA8BCgADASYAEwEKAAMBJgADARoAAwEmAAMBGgADASYAAwEaAAMBCgACARIAAQEHAAMBGgADAQoAAgESAAEBBwADARoAAwEKAAIBEQACAQcAAwEaACwBGgAsARoALAH/APsA"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[3695,3708],[3763,3765],[2853,3763],[3695,3765]],"seams":[],"caps":[[2854,2853],[3709,3708]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3709,3708],[1,2854,2853]],"arrivals":[[3708,3708]],"gates":[]}]}},
"148": {"n":"红城 · 二楼东翼","w":70,"h":50,"g":"KQ8BBhwAIg8CAAUPAQYcACIPAgAFDwEGHAAZDxAAAQYcABkPAwACDwcAAg8CAAEGHAAZDxAAAQYcABkPEAABBkUAAQY4AAIPBwACDwIAAQZFAAECDQgBDA4AGAgBDBAAAQYHDwIABA8BBiYAAQYNDwIAAQ8BBg0PAQYmAAEGAQ8CAAIPAgABDwMAAg8CAAEPAQYHAAYPAQYmAAEGAQ8CAAIPAgAHDwIAAQYBDwsAAQ8BBiYAAQYODwMAAQ8CAAUPBAABDwEGJgABBgIPDAAEDwIABg8DAAEPAQYmAAEGEAABDwoAAw8BBiYAAQYVAAIPAQACDwEAAw8BBiYAAQYVAAIPAQACDwMAAQ8BBiYAAQYDAAEPAwABDwMAAQ8QAAIPAQYmAAEGGwADDwEGJgABBhAAAQoNCAEEDgAYCAEEEAABBhwAGQ8DAAEKDAgBBBwAGg8BAAEPAQYpABoPAQABDwECBggBDD4ABw8BBj4ABw8BBkUAAQZFAAEGIgAgCAEMAgABBkIAAQYCAAEGQgABBgIAAQZCAAEGAgABBkIAAQYCAAEGIgAgDwEGAgABBj8PAQoCCAEEAgABAgIIAQw8DwEGAw8CAAMPAQY7DwEKAQQDDwIAAw8BAgYIAQw0DwEGAQ8IAAEPBQABDwEGNA8BBgEPCAABDwUAAQ8BBjQPAQYQAAEGNA8BBhAAAQY0DwEGCgABCgUIAQQ0DwECAQwIAAEKAQQ7DwECCAgBBP8POA8=","v":"KQAdASIAAgEFAB0BIgACAQUAHQEZAC0BGQADAQIABwECAB8BGQAtARkAjwECAAcBAgBlARkAEQEHAAIBBAAPASYAAgEBAAEBDQAPASYAAgEBAAgBBgAPAScAAwEBAAsBAQAPAScAAwEBAAIBBQAEAQEADwEbAAwBBAACAQYAAwEBAA8BGQAQAQEACgEDAA8BGQAVAQIAAQECAAEBAwAPARkAFQECAAEBAgADAQEADwEZAAMBAQADAQEAAwEBABABAgAPARkAGwEDAA8BGQAtARkALQEZAC0BGgABAQEAKgEaAAEBAQBGAQcAPwEHAP8B/wEPASAABAE/AAoBPAABAQMAAgEDAAEBOwACAQMAAgEDAAgBNAABAQEACAEBAAUBAQABATQAAQEBAAgBAQAFAQEAAQE0ABIBNAASATQAEgE0AAwBOwAKAf8AOAA=","fire":[],"ports":[[135,0,8,28,15],[135,0,28,28,27],[134,35,2,16,38],[138,13,25,14,28]],"doorInfo":[{"cells":[[0,7,28,15,0],[0,8,28,15,0],[0,9,28,15,0]],"branch":""},{"cells":[[0,26,28,27,0],[0,27,28,27,0],[0,28,28,27,0],[0,29,28,27,0]],"branch":""},{"cells":[[34,2,15,38,0],[35,2,16,38,0]],"branch":""},{"cells":[[13,25,14,28,0]],"branch":""}],"falls":[{"k":"safe","p":[[25,10],[26,10],[27,10],[28,10],[29,10],[30,10],[31,10],[32,10],[33,10],[34,10],[35,10],[36,10],[37,10],[38,10],[39,10],[40,10]],"t":[0,0,6],"push":true}],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[1413,15]],"KQAdASIAAgEFAB0BIgACAQUAHQEZAC0BGQADAQIABwECAB8BGQAtARkAjwECAAcBAgBlARkAEQEHAAIBBAAPASYAAgEBAAEBDQAPASYAAgEBAAgBBgAPAScAAwEBAAsBAQAPAScAAwEBAAIBBQAEAQEADwEbAAwBBAACAQYAAwEBAA8BGQAQAQEACgEDAA8BGQAVAQIAAQECAAEBAwAPARkAFQECAAEBAgADAQEADwEZAAMBAQADAQEAAwEBABABAgAPARkAGwEDAA8BGQAtARkALQEZAC0BGgABAQEAKgEaAAEBAQBGAQcAPwEHAP8B/wEPASAABAE/AAoBPAABAQMAAgEDAAEBOwACAQMAAgEDAAgBNAABAQEACAEBAAUBAQABATQAAQEBAAgBAQAFAQEAAQE0ABIBNAASATQAEgE0AAwBOwAKAf8AOAA="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[243,245],[561,587],[657,663],[1146,1153],[1821,1846],[243,733],[587,657],[1146,1846],[1821,1961]],"seams":[],"caps":[[175,245],[560,561],[1763,1833],[1960,1961]],"jumps":[[733,1153,"safe",733,1153]],"fires":[],"sites":[],"destinations":[[0,560,561],[1,1960,1961],[2,175,245],[3,1763,1833]],"arrivals":[[244,244],[245,245],[561,561],[1833,1833],[1961,1961]],"gates":[]}]}},
"149": {"n":"学寮长室","w":30,"h":33,"g":"/w8WDwEKDQgBDA8PAQYNDwEGDw8BBgUPAQAHDwEGDw8BBgUPAQAHDwEGDw8BBgUPAgAGDwEGDw8BBgEAAQ8JAAIPAQYPDwEGDQABBg8PAQYCAAEPBgABDwMAAQYPDwEGAg8HAAEPAQACDwEGDw8BBgYPBAADDwEGDw8BBgYPAwAEDwEGDw8BBgkAAg8BAAEPAQYPDwEGCQACDwEAAQ8BBg8PAQYDAAEPBwABDwEAAQYPDwEGAg8LAAEGDw8BBgMAAQ8GAAEPAgABBg8PAQYBDwIAAQ8HAAIPAQYPDwECBQgBDAEAAQoFCAEEFA8BBgEPAQABDwEGGQ8BBgMAAQYZDwEGAwABBhkPAQYDAAEGGQ8BAgEMAQABCgEEGg8BBgEAAQYODw==","v":"/wBYAAEBHQABAR0AAgEXAAEBAQAJARMADQERAAIBAQAGAQEAAwETAAcBAQABARkABAEaAAMBFQAJARUACQEVAAMBAQAHAQEAAQETAAsBEQADAQEABgEBAAIBEgACAQEABwEZAAEBHQABARwAAwEbAAMBGwADARwAAQEdAAEBDwA=","fire":[],"ports":[[155,14,32,30,5],[156,13,12,31,63]],"doorInfo":[{"cells":[[14,32,30,5,0]],"branch":""},{"cells":[[13,12,31,63,0]],"branch":""}],"falls":[],"tone":[-20,-20,-20,0],"guideSites":[[14,26,"学寮长室内的雾门","149/6","进中央新露出的门就到了学寮长室。从南侧落点往北是 Boss 雾门。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[403,404],[434,435],[674,675],[404,434],[435,675],[674,944]],"seams":[],"caps":[[373,403],[974,944]],"jumps":[],"fires":[],"sites":[[794,794]],"destinations":[[0,974,944],[1,373,403]],"arrivals":[[403,403],[944,944]],"gates":[794]}]},"gateNotes":[[14,26,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"150": {"n":"礼堂","w":20,"h":20,"g":"EwABDxMAAQ8TAAEPEwABDxMAAQ8TAAEPEwABDxAAAg8BAAEPAQARDwEAAw8PAAQPEQADDxEAAw8RAAMPEQAEDw8AAw8BAAEPDwADDwEAAg8NAAIPAQABDwIAAg8LAAIPAgABDwMAAw8HAAQPAgABDwQABA8DAAYPAgABDw==","v":"tgAPAQQAEQEDABEBAwARAQMAEQEEAA8BBQAPAQYADQEIAAsBCwAHAQ8AAwEJAA==","fire":[],"ports":[[9,9,19,44,63]],"doorInfo":[{"cells":[[8,19,44,63,2],[9,19,44,63,2],[10,19,44,63,2]],"branch":""}],"falls":[],"tone":[-20,-20,-20,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[389,369]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,389,369]],"arrivals":[[369,369]],"gates":[]}]}},
"151": {"n":"荒废的娼馆","w":30,"h":45,"g":"LQ8BCgcIAQwVDwEGBw8BBhUPAQYHDwECAQgBDBMPAQYEDwEABA8BBhMPAQYBDwYAAg8BBhMPAQYBDwgAAQYTDwEGAQ8EAAIPAQoBCAEEEw8BAgEIAQwBAAEKAwgBBBcPAQYBAAEGEg8BCgEIAQwGDwEGAQABBg8PAQoCCAEEAQ8BAgYIAQQBAAECAwgBDAsPAQYDDwEACA8BAAQPAQYLDwEGAw8BAAgPAQAEDwEGCw8BBgEPAQABDwEAAQ8BAAEPAQABDwEAAQ8DAAMPAQYLDwEGEQABBgsPAQYBDwwAAg8CAAEGCw8BBgEPEAABBgsPAQYBDxAAAQYLDwEGBQ8BAAsPAQYLDwEGAQ8BAAMPAQAKDwEAAQYLDwEGBQ8BAAsPAQYLDwEGBQ8BAAMPAQAHDwEGCw8BBgUPAQALDwEGCw8BBgEPAQADDwEACA8BAAIPAQYLDwEGBQ8BAAsPAQYLDwEGBQ8BAAsPAQYLDwEGBQ8BAAsPAQYLDwEGEQABBgsPAQYQAAEPAQYLDwEGEQABBgsPAQYBDwwAAQ8CAAEPAQYLDwEGAQ8BAAIPAQACDwQAAQ8FAAEGCw8BBgsAAQ8FAAEGCw8BBgEPAgABDwQAAg8BAAEPAgACDwEAAQYLDwEGDQABDwMAAQYLDwEGEQABBgsPAQYEAAIPCwABBgsPAQYQAAEPAQYLDwEGAwACDwcAAg8CAAEPAQYLDwECBwgBDAEAAQoHCAEEEw8BBgEAAQYbDwEGAQABBhsPAQYBAAEGGw8BBgEAAQYODw==","v":"jAABARoABgEYAAgBFgAEARsAAQEdAAEBHQABAR0AAQEUAAEBCAABARQAAQEIAAEBEgABAQEAAQEBAAEBAQABAQEAAQEBAAMBEAARAQ4ADAECAAIBDgAQAQ4AEAESAAEBHQABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEYABEBDQAQAQ4AEQEOAAwBAQACAQ8AAQECAAEBAgAEAQEABQENAAsBAQAFAQ4AAgEBAAQBAgABAQEAAgECAAEBDQANAQEAAwENABEBDQAEAQIACwENABABDgADAQIABwECAAIBFgABAR0AAQEdAAEBHQABAR0AAQEPAA==","fire":[[19,5]],"ports":[[8,14,44,41,10]],"doorInfo":[{"cells":[[14,44,41,10,2]],"branch":""}],"falls":[{"k":"ring","p":[[7,18],[8,18],[9,18],[10,18]],"t":[0,0,10]},{"k":"ring","p":[[12,18],[13,18],[14,18],[15,18],[16,18],[17,18],[18,18],[19,18],[20,18],[21,18],[22,18]],"t":[0,0,10]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[198,200],[437,438],[519,527],[849,857],[1063,1064],[170,200],[198,438],[437,527],[521,851],[853,1063],[1064,1304]],"seams":[],"caps":[[169,170],[549,519],[557,527],[1334,1304]],"jumps":[[549,849,"ring",519,849],[557,857,"ring",527,857]],"fires":[[169,170]],"sites":[],"destinations":[[0,1334,1304]],"arrivals":[[1304,1304]],"gates":[]}]}},
"152": {"n":"图书室之梦 · 地下牢","w":80,"h":65,"g":"/w+WDwEKAQgBDAMPAQotCAEMGw8BBgEAAQYDDwEGBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgYAAQQDDwEGGw8BBgEAAQYDDwEGBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgYAAQQDDwEGGw8BBgEAAQYDDwEGAQ8DAAECAQQBDwMAAQIBBAEPAwABAgEEBA8BAgEEAwABDwECAQQDAAEPAQIGAAEEAQ8CAAEGGw8BBgEAAQYDDwEGAwABDwECAQQDAAEPAQIBBAMAAQ8BAgEEAQ8CAAEPAQIBBAEPAwABAgEEAQ8DAAECBgABBAMAAQYbDwEGAQABBgMPAQYEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECBgABBAMAAQYWDwUIAQQBAAECAwgBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIGAAEEAwABBhwPAQAFDwQAAg8EAAIPBAACDwQAAg8EAAIPBAAEDwEAAw8DAAEGHA8BAAYPAQAFDwEABQ8BAAQPBAADDwEABQ8BAAYPAQADDwMAAQYWDzkAAQYWDzkAAQYWDwIIAQwBAAEKAQgBDDIAAQYYDwEGAQABBgEPAQYDAAEKEggBDAQAAQoSCAEMAwABBhgPAQIBCAEEAQ8BBgMAAQIBBAQPAQIBBAQPAQIBBAQPAQIBBAQAAQIBBAQPAQIBBAQPAQIBBAQPAQIBBAMAAQYcDwEGAwABAgEEBA8BAgEEBA8BAgEEBA8BAgEEBAABAgEEBA8BAgEEBA8BAgEEBA8BAgEEAwABBhwPAQYDAAECAQQDAAEPAQIBBAMAAQ8BAgEEAwABDwECAQQEAAECAQQBDwMAAQIBBAEPAwABAgEEAQ8DAAECAQQDAAEGHA8BBgMAAQIBBAEPAwABAgEEAQ8DAAECAQQBDwMAAQIBBAQAAQIBBAMAAQ8BAgEEAwABDwECAQQDAAEPAQIBBAMAAQYcDwEGAwABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEAwABBhwPAQYDAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQDAAEGHA8BBgMAAg8EAAIPBAACDwQAAg8EAAIPBAACDwQAAg8EAAIPAwABBhwPAQYDAAMPAQAFDwEABQ8BAAQPBAADDwEABQ8BAAUPAQAEDwMAAQYcDwEGMgABBhwPAQYyAAEGHA8BBjIAAQYcDwECCQgBDAQAAQoUCAEMBAABCgkIAQQgDwEGBA8BAgEEBAABAgEAAQQEDwECAQQEDwECAQQEDwECAQABBAQAAQYEDwEGJQ8BBgQPAQIBBAQAAQIBAAEEBA8BAgEEBA8BAgEEBA8BAgEAAQQEAAEGBA8BBiUPAQYBDwMAAQIBBAQAAQIBAAEEAwABDwECAQQDAAEPAQIBBAMAAQ8BAgEAAQQEAAEGAQ8DAAEGJQ8BBgMAAQ8BAgEEBAABAgEAAQQBDwMAAQIBBAEPAwABAgEEAQ8DAAECAQABBAQAAQYDAAEPAQYlDwEGBAABAgEEBAABAgEAAQQEAAECAQQEAAECAQQEAAECAQABBAQAAQYEAAEGJQ8BBgQAAQIBBAQAAQIBAAEEBAABAgEEBAABAgEEBAABAgEAAQQEAAEGBAABBiUPAQYEAAIPBAADDwQAAg8EAAIPBAADDwQAAQ8EAAEGJQ8BBgEPAQAEDwQABA8BAAUPAQAFDwEABQ8EAAIPAQACDwEGJQ8BBikAAQYlDwEGKQABBiUPAQYpAAEGJQ8BAikIAQT/D/8P/w//D/8P/w//D1IP","v":"/wCWAAMBAwAvARsAAwEDAAEBBAACAQQAAgEEAAIBBAACAQQAAgEEAAgBAwABARsAAwEDAAEBBAACAQQAAgEEAAIBBAACAQQAAgEEAAgBAwABARsAAwEDAAEBAQAFAQEABQEBAAUBBAAFAQEABQEBAAgBAQADARsAAwEDAAQBAQAFAQEABQEBAAIBAQACAQEAAgEBAAUBAQAPARsAAwEDAC8BFgA6ARwAAQEFAAQBAgAEAQIABAECAAQBAgAEAQIABAEEAAEBAwAEARwAAQEGAAEBBQABAQUAAQEEAAQBAwABAQUAAQEGAAEBAwAEARYAOgEWADoBFgA6ARgAAwEBAAQBFAAEARQABAEYAAMBAQAEARQABAEUAAQBHAAEARQABAEUAAQBHAAEAQIAAwEDAAMBAwADAQMABAEDAAMBAwADAQMAAwECAAQBHAAEAQMAAwEDAAMBAwADAQIABAECAAMBAwADAQMAAwEDAAQBHAAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBHAAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBHAAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBHAAEAQMAAQEFAAEBBQABAQQABAEDAAEBBQABAQUAAQEEAAQBHAA0ARwANAEcADQBHAAPARYADwEgAAEBBAAGARYABQEEAAEBJQABAQQABgEWAAUBBAABASUAAQEBAAkBAwADAQMAAwEDAAMBBAAFAQEABAElAAQBAQAGAQQAAwEDAAMBAwADAQMACAEBAAEBJQALAQMABAECAAQBAgAEAQMACgElAAsBAwAEAQIABAECAAQBAwAKASUABQECAAQBAwAEAQIABAECAAQBAwAEAQEABQElAAEBAQABAQQABAEEAAEBBQABAQUAAQEFAAQBAgABAQIAAQElACsBJQArASUAKwElACsB/wD/AP8A/wD/AP8A/wBSAA==","fire":[],"ports":[[101,6,6,15,40],[181,0,15,23,20],[198,3,17,6,4],[202,50,13,31,10]],"doorInfo":[{"cells":[[6,6,15,40,0]],"branch":""},{"cells":[[0,14,23,20,0],[0,15,23,20,0]],"branch":""},{"cells":[[3,17,6,4,2]],"branch":""},{"cells":[[50,13,31,10,2]],"branch":"","condition":"游戏进行度达到 1"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1121,1170],[566,1126],[1121,1201],[1123,1283]],"seams":[],"caps":[[486,566],[1090,1170],[1200,1201],[1363,1283]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,486,566],[1,1200,1201],[2,1363,1283],[3,1090,1170]],"arrivals":[[566,566],[1121,1121],[1170,1170],[1283,1283]],"gates":[1121,1201]}]}},
"153": {"n":"市街上层 · 学院前街道","w":25,"h":50,"g":"Jw8BABgPAQAYDwEAFQ8GABQPBQAUDwUAFA8FABQPBQANDwEABg8FABQPAQoBDAEAAQoCCAEMAQ8BABAPAQIBBAEAAQICAAEEAw8DAA4PAQAYDwEAGA8FAAIPAgAODwEAAQ8IABcPAQATDwEABA8BABgPAQAWDwQAFA8DAA4PAQoBAAIPAQwCDwMADw8BAgMAAQQEDwEAGA8BABgPAgATDwMAAg8BAA4PBgABDwQADg8GABMPAgAXDwIAFw8CAAEPAQACDwEAEg8CABIPAQABDwEAAg8CABUPAQABDwIABQ8BABEPAgAMDwIABQ8DAAEPAgAIDwEKAQwNDwIAFw8CABcPCAABDwEAAw8CAAYPEwAHDwEAAg8EAAMPBAAODwMACw8CAAsPAgAXDwIACQ8DAAsPAgAJDwMACw8DABYPAwABDwIAEw8CABcPAgAXDwIADA8=","v":"JwABARgAAQEYAAEBFQAGARQABQEUAAUBFAAFARQABQEUAAUBFgABARgAAQEYAAEBGAABARgABQECAAIBEAAIARcAAQEYAAEBGAABARYABAEUAAMBFQADARgAAQEYAAEBGAACARMAAwECAAEBDgAGAQEABAEOAAYBEwACARcAAgEXAAIBFwACARcAAgEXAAIBFwACARcAAgEXAAIBFwACARcACAEBAAEBAwACAQYAEwEHAAEBAgAEAQMABAEOAAMBGAACARcAAgEXAAIBFwADARYAAwEWAAIBFwACARcAAgEMAA==","fire":[],"ports":[[8,12,49,8,1],[9,14,2,19,88]],"doorInfo":[{"cells":[[11,49,8,1,2],[12,49,8,1,2]],"branch":""},{"cells":[[14,2,19,88,8]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[372,15]],"JwABARgAAQEYAAEBFQAGARQABQEUAAUBFAAFARQABQEUAAUBFgABARgAAQEYAAEBGAABARgABQECAAEBEQAIARcAAQEYAAEBGAABARYABAEUAAMBFQADARgAAQEYAAEBGAACARMAAwECAAEBDgAGAQEABAEOAAYBEwACARcAAgEXAAIBFwACARcAAgEXAAIBFwACARcAAgEXAAIBFwACARcACAEBAAEBAwACAQYAEwEHAAEBAgAEAQMABAEOAAMBGAACARcAAgEXAAIBFwADARYAAwEWAAIBFwACARcAAgEMAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[113,114],[188,189],[364,368],[393,395],[493,495],[618,619],[639,641],[660,664],[666,669],[960,961],[1211,1212],[89,114],[113,188],[189,364],[368,393],[395,495],[493,618],[619,669],[639,664],[641,666],[660,960],[961,1211]],"seams":[],"caps":[[64,89],[1237,1212]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1237,1212],[1,64,89]],"arrivals":[[89,89],[1211,1211]],"gates":[339]}]},"gateNotes":[[14,13,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"154": {"n":"图书室","w":44,"h":50,"g":"/w8TDwEKFggBDBQPAQYDDwEABQ8BAAEPAQABDwEAAw8BAAQPAQYUDwEGFg8BBhQPAQYWDwEGFA8BBhYPAQYUDwEGFg8BBhQPAQYWAAEGFA8BBhYAAQYUDwEGFgABBhQPAQYCDwMADA8DAAIPAQYUDwEGAg8DAAwPAwACDwEGFA8BBgEAAQ8DAAwPAwABDwEAAQYUDwEGFgABBhQPAQYWAAEGFA8BAgUIAQwKAAEKBQgBBBQPAQYGDwoABg8BBhQPAQYGDwkABw8BBhQPAQYCAAIPAgABDwgAAw8CAAIPAQYUDwEGBAACDwQAAg8GAAIPAgABBhQPAQYCDwgAAg8KAAEGFA8BAgUIAQwEAAIPBAABCgUIAQQUDwEGBg8EAAIPBAAGDwEGFA8BBgYPBAACDwQABg8BBhQPAQYEDw0AAg8BAAIPAQYUDwEGFgABBhQPAQYCDxIAAg8BBhQPAQIFCAEMCgABCgUIAQQUDwEGBg8KAAYPAQYUDwEGBg8KAAYPAQYUDwEGBg8KAAQPAQABDwEGFA8BBgEPFAABDwEGFA8BBgIPBwACDwoAAQ8BBhQPAQIDCAEMAQABChAIAQQYDwEGAQABBikPAQYBAAEGKQ8BBgEAAQYpDwECAQgBBP8PUA8=","v":"/wD/AB0AFgEWABYBFgAWARgAAwEMAAMBGgADAQwAAwEYAAEBAQADAQwAAwEBAAEBFgAWARYAFgEcAAoBIgAKASIACQEdAAIBBQAIAR0ABAECAAQBAgAGAQIAAgEYAAgBAgAKARwABAECAAQBIgAEAQIABAEiAAQBAgAEASAADQECAAEBGAAWARgAEgEeAAoBIgAKASIACgEiAAoBBAABARgAFAEZAAcBAgAKARsAAQErAAEBKwABASsAAQH/AH0A","fire":[],"ports":[[155,15,41,54,9]],"doorInfo":[{"cells":[[15,41,54,9,0]],"branch":""}],"falls":[],"tone":[-20,-20,-20,0],"controls":[[21,20,"academy"]],"eventArrivals":[[155,21,21]],"guideSites":[[21,20,"图书室深处的战斗","154/5","上二楼后先向右，进走廊右端的图书室。往里走到中央的人影前，调查并击败它。"]],"landmarks":[[21,20,"图书室深处"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[942,945],[1073,1074],[1599,1601],[901,945],[942,1074],[1073,1601],[1599,1775]],"seams":[],"caps":[[1819,1775]],"jumps":[],"fires":[],"sites":[[901,901],[901,901],[901,901]],"destinations":[[0,1819,1775]],"arrivals":[[945,945],[1775,1775]],"gates":[901]}]}},
"155": {"n":"牛津学院 · 校内","w":110,"h":38,"g":"OQ8BBjsPAQoFCAEMKw8BBjsPAQYFDwEGKw8BBjsPAQYFDwEGKw8BBjsPAQYFDwEGKw8BBicPAQoECAEMDg8BBgUPAQYQDwMAGA8BBicPAQYEDwEGDg8BBgUAAQYQDwMAGA8BBicPAQYEDwEGDg8BBgUAAQYQDwMAGA8BBiMPAQoDCAEEBA8BAgEMDQ8BBgUAAQYQDwMAFQ8BAAIPAQYjDwEGCQ8BBg0PAQYFAAECCwgBDAQPAwAVDwEAAg8BBiMPAQYEDwQAAQ8BBg0PAQYCAAEPAgABBhAPAwAVDwEAAg8BBiMPAQYEDwQAAQ8BBg0PAQYFAAEGEA8DABUPAQACDwEGIw8BBggAAQ8BBg0PAQYFAAEGDQACDwUAAg8BAAIPAQACDwEAAg8BAAIPAQACDwEAAg8BAAIPAQYjDwEGAQ8HAAEPAQYMDwEKAQABDAMAAQoBBCsAAQYjDwEGCQABBgwPAQYCDwMAAg8MAAEKAggBDAMAAQoXCAEEIw8BBgEPBwABDwEGDA8BBgIPAwACDwIAAQoFCAEMAgABDwEGAg8BBgMAAQYdDwEKCggBDBIPAQYCDwcAAQYMDwEGCQABAgUAAQQCAAEPAQYCDwEGAwABBh0PAQYKDwEGEg8BAgQIAQwBAAEKAggBBAwPAQYJAAcPAgABDwEGAg8BBgMAAQYdDwEGCg8BBhcPAQYBAAEGDg8BCgEABQgBDAMABw8CAAEPAQICCAEEAwABAhMIAQwJDwEGCg8BBhcPAQIBCAEEDg8BBgQPAgABDwQAAg8BAAIPAwABDwEGAw8DABQPAQIJCAEECg8BBigPAQYHDwwAAQ8BBgMPAwAfDwUAAg8CAAEPAQYoDwEGBw8NAAEGAw8DACAPAQACDwQAAQ8BAAEGKA8BBgcPDQAFDwMACw8FAA8PAQACDwUAAQ8BBigPAQYVDywAAQ8BAAEPAQYoDwEGFQ8CAAgPBAAIDwIAAg8BCgkIAQwEAAIPAQACDwEAAQYoDwEGFg8BAAgPAgABDwEACA8CAAIPAQYJDwEGAgABDwEAAg8CAAEPAQABBigPAQYVDxgAAg8BBgkPAQYBDwMAAg8EAAEGKA8BBhYPFwACDwEGCQ8BBgEPAwACDwEAAw8BBigPAQYVDwYAAQ8PAAEPAQACDwEGCQ8BBgEPAQABDwQAAw8BBigPAQYEDxMABA8EAAUPAwAEDwIAAg8BBgkPAQYBDwkAAQYoDwEGFwAEDwQABA8EAAQPBAABBgkPAQIKCAEEKA8BBgMAAQ8CAAEKDQgBDAEPEAABDwcAAQ8BBj0PAQYCDwQAAQYNDwEGAQ8YAAEPAQY9DwEGBgABBg0PAQYBDwMAAQ8BAAMPAgABDwYAAw8CAAEPAQABDwEGPQ8BAgYIAQQNDwECCwgBDAMAAQoKCAEEXg8BBgMAAQZpDwEGAwABBmkPAQYDAAEGQw8=","v":"/wD/AEYAAwFVAAUBEQADAVUABQERAAMBVQAFAREAAwEVAAEBPwAFAREAAwEVAAEBKwAEARAAAgEBAAIBEQADARUAAQErAAQBEAAFAREAAwEVAAEBJwAIARAABQEBAA0BAgAFAQIAAQECAAEBAgABAQIAAQECAAEBAgABAQIAAQEoAAcBEQADAQIAKwElAAkBEAADAQIADAEEAAMBPgAHAREAAwECAAIBBwACAQUAAwE/AAcBDgAJAQcAAgEFAAMBQgABAREACQEHAAIBBQADAUIAAQEXAAMBBwACAQUAAwFaAAQBAgABAQIAAwEFAAMBWgAMAQUAAwEfAAUBAgACATIADQEEAAMBIAABAQIABAEzAA0BBQADAQsABQEPAAEBAgAFAUAALAEBAAEBQAACAQgABAEIAAIBDQAEAQIAAQECAAEBQAABAQgAAgEBAAEBCAACAQ0AAgEBAAEBAgACAQEAAQE/ABgBDgADAQIABAFAABcBDgADAQIAAQFCAAYBAQAPAQEAAQEOAAEBAQAEATEAEwEEAAQBBQADAQQAAgEOAAkBKgAXAQQABAEEAAQBBAAEAT8AAwEBAAIBEAAQAQEABwFCAAQBEAAYAUAABgEQAAMBAQABAQMAAgEBAAYBAwACAQEAAQFhAAMBawADAWsAAwFrAAMBRAA=","fire":[],"ports":[[9,40,37,18,66],[154,54,8,15,40],[155,60,22,99,16],[155,99,17,60,23],[149,30,4,14,31]],"doorInfo":[{"cells":[[39,37,18,66,0],[40,37,18,66,0],[41,37,18,66,0]],"branch":""},{"cells":[[54,8,15,40,0]],"branch":""},{"cells":[[60,22,99,16,0]],"branch":""},{"cells":[[99,17,60,23,2]],"branch":""},{"cells":[[30,4,14,31,8]],"branch":"","mechanism":"academy"}],"falls":[{"k":"ring","p":[[13,22],[14,22],[15,22],[16,22],[17,22],[18,22],[19,22],[20,22],[21,22],[22,22],[23,22],[24,22],[25,22]],"t":[0,0,7]}],"tone":[-20,-20,-20,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[1089,15]],"/wD/AEYAAwFVAAUBEQADAVUABQERAAMBVQAFAREAAwEVAAEBPwAFAREAAwEVAAEBKwABAQEAAgEQAAIBAQACAREAAwEVAAEBKwAEARAABQERAAMBFQABAScACAEQAAUBAQANAQIABQECAAEBAgABAQIAAQECAAEBAgABAQIAAQECAAEBKAAHAREAAwECACsBJQAJARAAAwECAAwBBAADAT4ABwERAAMBAgACAQcAAgEFAAMBPwAHAQ4ACQEHAAIBBQADAUIAAQERAAkBBwACAQUAAwFCAAEBFwADAQcAAgEFAAMBWgAEAQIAAQECAAMBBQADAVoADAEFAAMBHwAFAQIAAgEyAA0BBAADASAAAQECAAQBMwANAQUAAwELAAUBDwABAQIABQFAACwBAQABAUAAAgEIAAQBCAACAQ0ABAECAAEBAgABAUAAAQEIAAIBAQABAQgAAgENAAIBAQABAQIAAgEBAAEBPwAYAQ4AAwECAAQBQAAXAQ4AAwECAAEBQgAGAQEADwEBAAEBDgABAQEABAExABMBBAAEAQUAAwEEAAIBDgAJASoAFwEEAAQBBAAEAQQABAE/AAMBAQACARAAEAEBAAcBQgAEARAAGAFAAAYBEAADAQEAAQEDAAIBAQAGAQMAAgEBAAEBYQADAWsAAwFrAAMBawADAUQA"]},"guideSites":[[30,4,"书架后的中央门","155/67","战后镜头会给你看移开的书架，随后回到图书室。向南走到底，从原门出去，沿二楼向左走到北墙中央。"],[99,9,"爱丽丝的回忆","155/77","从门外篝火出发，戴伊迪丝的戒指穿过外门，再往北进校舍。在右侧雕像间进隐藏房，往北找火焰。"]],"walkways":{"bands":{"0":0,"1":2,"31":2,"71":2,"100":2},"variants":[{"lines":[[690,691],[1453,1484],[2112,2113],[2219,2222],[2558,2561],[2579,2590],[2902,2909],[3209,3218],[3341,3342],[3438,3451],[580,690],[691,2561],[1044,1484],[1089,1859],[1453,2113],[2112,2222],[2219,2329],[2558,3438],[2579,2909],[2902,3342],[3341,3451],[3450,4000]],"seams":[],"caps":[[470,580],[934,1044],[1969,1859],[2439,2329],[2480,2590],[4110,4000]],"jumps":[[2439,3209,"ring",2329,3209]],"fires":[],"sites":[[470,580],[1089,1089]],"destinations":[[0,4110,4000],[1,934,1044],[2,2480,2590],[3,1969,1859],[4,470,580]],"arrivals":[[580,580],[1044,1044],[1859,1859],[2590,2590],[4000,4000]],"gates":[1089,3209]},{"lines":[[690,691],[1453,1484],[2112,2113],[2219,2222],[2558,2561],[2579,2590],[2902,2909],[3209,3218],[3341,3342],[3438,3451],[580,690],[691,2561],[1044,1484],[1089,1859],[1453,2113],[2112,2222],[2219,2329],[2558,3438],[2579,2909],[2902,3342],[3341,3451],[3450,4000]],"seams":[],"caps":[[470,580],[934,1044],[1969,1859],[2439,2329],[2480,2590],[4110,4000]],"jumps":[[2439,3209,"ring",2329,3209]],"fires":[],"sites":[[470,580],[1089,1089]],"destinations":[[0,4110,4000],[1,934,1044],[2,2480,2590],[3,1969,1859]],"arrivals":[[1044,1044],[1859,1859],[2590,2590],[4000,4000]],"gates":[580,1089,3209]},{"lines":[[690,691],[1453,1484],[2112,2113],[2219,2222],[2558,2561],[2579,2590],[2902,2909],[3209,3218],[3341,3342],[3438,3451],[580,690],[691,2561],[1044,1484],[1089,1859],[1453,2113],[2112,2222],[2219,2329],[2558,3438],[2579,2909],[2902,3342],[3341,3451],[3450,4000]],"seams":[],"caps":[[470,580],[934,1044],[1969,1859],[2439,2329],[2480,2590],[4110,4000]],"jumps":[[2439,3209,"ring",2329,3209]],"fires":[],"sites":[[470,580],[1089,1089]],"destinations":[[0,4110,4000],[1,934,1044],[2,2480,2590],[3,1969,1859],[4,470,580]],"arrivals":[[580,580],[1044,1044],[1859,1859],[2590,2590],[4000,4000]],"gates":[3209]},{"lines":[[690,691],[1453,1484],[2112,2113],[2219,2222],[2558,2561],[2579,2590],[2902,2909],[3209,3218],[3341,3342],[3438,3451],[580,690],[691,2561],[1044,1484],[1089,1859],[1453,2113],[2112,2222],[2219,2329],[2558,3438],[2579,2909],[2902,3342],[3341,3451],[3450,4000]],"seams":[],"caps":[[470,580],[934,1044],[1969,1859],[2439,2329],[2480,2590],[4110,4000]],"jumps":[[2439,3209,"ring",2329,3209]],"fires":[],"sites":[[470,580],[1089,1089]],"destinations":[[0,4110,4000],[1,934,1044],[2,2480,2590],[3,1969,1859]],"arrivals":[[1044,1044],[1859,1859],[2590,2590],[4000,4000]],"gates":[580,3209]}],"closedBands":{"0":1,"1":3,"31":3,"71":3,"100":3},"requires":"academy"}},
"156": {"n":"永不终焉的茶会","w":65,"h":65,"g":"FgABBA0PAQYDDwECLgABBAcPAQkBDwEJBw8BAi4AAQQRDwECLgABBAIPAQYBCQQPAQkIDwECLgABBAkPAQYDDwEAAQYBCQEPAQIuAAEEAw8BBg0PAQIuAAEEAQYBCQ8PAQIuAAEEBQ8BCQIPAQYIDwECLwACCAEMCw8BCgIIMgABBAYPAQYEDwECNAABBAsPAQIzAAEEDQ8BAjAAAQQRDwECLQABBAgPAwAIDwECKwABBAgPBQAIDwECKgABBAgPBQAIDwECKQABBAkPBQAJDwECKAABBAgPBwAIDwECJwABBAcPCgAIDwECJgABBAYPDAAHDwECJgABBAQPCAABDwcABQ8BAiUAAQQEDxQAAw8BAiQAAQQDDxYAAg8BAiQAAQQBDwcAAQ8BAAEPAQABDwEAAQ8BAAMPBwABDwECJAABBAEPBQAPDwUAAQ8BAiQAAQQFABEPBQABAiQAAQQBDwUADw8GAAECJQABDAcAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwcAAQomAAEEFgADDwECJgABBBkAAQInAAEMFwABCigAAQQBAAMPEwABAikAAQwRAAMPAQABCioAAQQDAAMPDwABAisAAQwTAAEKLQABDAwAAw8CAAEKLwABCAEMDQABCgEIMgABDAEAAw8HAAEKNQACCAEMBQABCgIIOQABCAEMAQABCgEIPQABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQI+AAEEAQABAj4AAQQBAAECPgABBAEAAQIgAA==","v":"/wD/AP8AbgADAT0ABQE8AAUBPAAFATsABwE4AAoBNgAMATMACAEBAAcBMAAUASwAFgEpAAcBAQABAQEAAQEBAAEBAQABAQMABwEoAAUBDwAFAScABQERAAUBJwAFAQ8ABgEnAAcBAQABAQEAAQEBAAEBAQABAQEAAQEBAAcBKAAWASsAGQEpABcBKgABAQMAEwErABEBAwABASwAAwEDAA8BLQATAS8ADAEDAAIBMgANATUAAQEDAAcBOQAFAT4AAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBQAABAUAAAQFAAAEBIQA=","fire":[[31,35]],"ports":[[149,31,64,13,13],[24,31,12,12,23]],"doorInfo":[{"cells":[[31,64,13,13,0]],"branch":""},{"cells":[[31,12,12,23,0]],"branch":""}],"falls":[],"inlets":[{"points":[[31,14]],"sources":[[159,7,13],[159,13,16],[159,26,13],[159,28,15],[159,47,16],[159,61,8]]}],"guideSites":[[36,23,"爱丽丝的回忆","156/44","从篝火向北到茶桌旁，调查桌上的火焰。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[941,943],[1138,1139],[1204,1205],[1270,1271],[1466,1470],[1729,1730],[1792,1794],[1851,1857],[2240,2241],[2370,2371],[876,941],[943,1138],[1139,1204],[1205,1270],[1271,1466],[1470,1730],[1729,1794],[1792,1857],[1851,2241],[2240,2370],[2371,4126]],"seams":[],"caps":[[811,876],[1531,1466],[2306,2241],[4191,4126]],"jumps":[],"fires":[[2306,2241]],"sites":[[1531,1466]],"destinations":[[0,4191,4126],[1,811,876]],"arrivals":[[876,876],[941,941],[4126,4126]],"gates":[]}]}},
"157": {"n":"时计塔 · 齿轮区","w":79,"h":79,"g":"Fg8CAE8PAgBPDwIATw8CAE8PAgBPDwIATw8CAE8PCwBFDwoARg8JAEkPAwBMDwMATA8DAEwPAwBMDwMATA8DAEwPAwBMDwMATA8DAEwPAwAvDyEALg8hADkPAwBMDwMATA8DAEwPAwBMDwMATA8DAEwPAwBMDwMASg8OAEEPDgBJDwMATA8DAEwPAwBMDwMATA8DAEwPAwBLDyUAKg8lADoPAwBMDwMATA8DAEwPAwBMDwMATA8DAEoPDgBBDw4ASQ8DAEwPAwBMDwMATA8DAEwPAwBMDwMATA8DADoPGwA0DxsANQ8DAEwPAwBMDwMATA8DAEwPAwA4DxkANA8CAAEPGAAyDwIAFw8BADMPAgAZDwEAMQ8CABsPAQAvDwIAHQ8BAC0PAgBMDwEA/w//D/8PGA8=","v":"/wD/AE8ACwFFAAoBRgAJAUkAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwEvACEBLgAhATkAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwFMAAMBSgAOAUEADgFJAAMBTAADAUwAAwFMAAMBTAADAUwAAwFLACUBKgAlAToAAwFMAAMBTAADAUwAAwFMAAMBTAADAUoADgFBAA4BSQADAUwAAwFMAAMBTAADAUwAAwFMAAMBTAADAToAGwE0ABsBNQADAUwAAwFMAAMBTAADAUwAAwE4ABkBNwAYAUsAAQFOAAEBTgABAU4AAQH/AP8A/wCUAA==","fire":[],"ports":[[24,13,62,12,13],[158,36,7,32,38]],"doorInfo":[{"cells":[[13,62,12,13,4]],"branch":""},{"cells":[[36,7,32,38,0]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[678,15]],"/wD/AE8ACwFFAAkBRwAJAUkAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwEvACEBLgAhATkAAwFMAAMBTAADAUwAAwFMAAMBTAADAUwAAwFMAAMBSgAOAUEADgFJAAMBTAADAUwAAwFMAAMBTAADAUwAAwFLACUBKgAlAToAAwFMAAMBTAADAUwAAwFMAAMBTAADAUoADgFBAA4BSQADAUwAAwFMAAMBTAADAUwAAwFMAAMBTAADAToAGwE0ABsBNQADAUwAAwFMAAMBTAADAUwAAwE4ABkBNwAYAUsAAQFOAAEBTgABAU4AAQH/AP8A/wCUAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[590,594],[1605,1621],[2395,2401],[3033,3048],[3680,3684],[4378,4395],[4912,4931],[594,1621],[1605,2395],[2401,3033],[3048,3680],[3684,4395],[4378,4931]],"seams":[],"caps":[[589,590],[4911,4912]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,4911,4912],[1,589,590]],"arrivals":[[590,590],[4912,4912]],"gates":[]}]}},
"158": {"n":"时计塔 · 篝火与上层","w":38,"h":45,"g":"FA8BAgEAAQQBAAECAQABBB8PAQYCDwEAAg8BBh8PAQYFAAEGHw8BBgEPBAABBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBh8PAQYFAAEGHw8BBgUAAQYfDwEGBQ8BBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBh8PAQYFDwEGHw8BBgUPAQYfDwEGBQ8BBhIPAQoMCAEEBQ8BBhIPAQYNDwUAAQYSDwEGDQ8FAAEGEg8BBhIAAQYSDwEGAwABCggIAQwFAAEGEg8BBgMAAQYIDwEGBQABBhIPAQYDAAEGCA8BAgEIAQwBAAEKAQgBBBIPAQYDAAEGCg8BBgEAAQYUDwEGAwABBgoPAQYBAAEGFA8BBgMAAQYKDwEGAQABBhQPAQYDAAEGBg8BCgMIAQQBAAECBwgBDAwPAQYDAAEGBg8BBgQPAQAVDwEGAwABBgYPAQYEDwEAFQ8BBgMAAQYGDwEGDwALDwEGAwABBgYPAQYOAAEPAgAJDwEGAwABBgYPAQYNAAEOAw8CAAcPAQYDAAEGBg8BAg0IAQQMDwECAQwBAAEKAQQiDwEGAQABBiMPAQYBAAEGGw8=","v":"FwABASUAAQEjAAUBIgAEAf8A6gAFASEABQH/AFIABQEhAAUBFAASARQAAwEKAAUBFAADAQoABQEUAAMBDAABARYAAwEMAAEBFgADAQwAAQEWAAMBDAABARYAAwEMAAEBFgADAQwAAQEWAAMBDAABARYAAwEIAA8BDAADAQgADgENAAMBCAANAQ4AAwEkAAEBJQABASUAAQEcAA==","fire":[[20,39]],"ports":[[157,33,38,37,7],[159,9,44,52,14],[160,23,0,41,28]],"doorInfo":[{"cells":[[33,38,37,7,0]],"branch":""},{"cells":[[9,44,52,14,0]],"branch":""},{"cells":[[23,0,41,28,0]],"branch":""}],"falls":[{"k":"ring","p":[[22,3],[23,3],[24,3],[25,3]],"t":[0,0,13]},{"k":"ring","p":[[21,17],[22,17],[23,17],[24,17],[25,17]],"t":[0,0,9]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[99,100],[631,632],[1073,1087],[1464,1476],[61,99],[1011,1467],[1073,1643]],"seams":[],"caps":[[23,61],[138,100],[669,631],[1477,1476],[1502,1464],[1681,1643]],"jumps":[[138,632,"ring",100,632],[669,1011,"ring",631,1011]],"fires":[[1502,1464]],"sites":[],"destinations":[[0,1477,1476],[1,1681,1643],[2,23,61]],"arrivals":[[61,61],[1476,1476],[1643,1643]],"gates":[1239]}]},"gateNotes":[[23,32,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"159": {"n":"时计塔 · 外壁","w":70,"h":30,"g":"CQ8DAAMPAgAaDwoAGg8DACAPCQAbDwEAJw8DAB0PAQAiDwEAAg8DAB0PAgAeDwEABQ8DAD0PAQAFDwMAQw8DABgPAgAIDwIADQ8DAA8PAwAHDwIADw8CAAgPAgANDwMADw8DAAYPAwAPDwIACA8CAA0PAwAPDwMABg8DAA8PAgAIDwIADQ8DAA4PBAAGDwMADw8CAAgPAgANDwMADg8EAAYPAwAPDwIACA8CAA0PAwAGDwIABg8BAAIPAQAGDwMADw8CAAgPEgAGDwEACg8BAAYPAwAPDzcADw83AA8PAgABDwYAAQ8CAA0PBwABDw4AAQ8HAP8P/w//D5kP","v":"KwAKAT0ACQFDAAMBQwADAUMAAwFDAAMBQwADARgAAgEIAAIBDQADAQ8AAwEHAAIBDwACAQgAAgENAAMBDwADAQYAAwEPAAIBCAACAQ0AAwEPAAMBBgADAQ8AAgEIAAIBDQADAQ4ABAEGAAMBDwACAQgAAgENAAMBDgAEAQYAAwEPAAIBCAACAQ0AAwEGAAIBBgABAQIAAQEGAAMBDwACAQgAEgEGAAEBCgABAQYAAwEPADcBDwA3AQ8AAgEBAAYBAQACAQ0ABwEBAA4BAQAHAf8A/wD/AJkA","fire":[],"ports":[[160,41,13,14,28],[158,52,13,9,43]],"doorInfo":[{"cells":[[41,13,14,28,0]],"branch":""},{"cells":[[52,13,9,43,0]],"branch":""}],"falls":[{"k":"ring","p":[[7,7],[7,8],[7,9],[7,10],[7,11],[7,12],[7,13],[7,14],[7,15],[7,16],[8,7],[8,16]],"t":[156,31,14]},{"k":"ring","p":[[10,16],[11,16],[12,16],[13,16],[14,16],[15,16]],"t":[156,31,14]},{"k":"ring","p":[[17,7],[18,7],[18,8],[18,9],[18,10],[18,11],[18,12],[18,13],[19,13],[20,13],[21,13],[22,13],[23,13],[24,13],[25,13],[26,13],[27,13],[28,13],[29,13],[30,13],[31,13],[32,7],[32,8],[32,9],[32,10],[32,11],[32,12],[32,13],[33,7],[34,7]],"t":[156,31,14]},{"k":"ring","p":[[17,16],[18,15],[18,16],[19,15],[20,15],[21,15],[22,15],[23,15],[24,15],[25,15],[26,15],[27,15],[28,15],[29,15],[30,15],[31,15],[32,15],[32,16],[33,16],[34,16],[35,16],[36,16],[37,16],[38,16]],"t":[156,31,14]},{"k":"ring","p":[[40,16],[41,16],[42,16],[43,16],[44,16],[45,16],[46,16],[47,16],[48,16],[49,16],[50,16],[51,16],[52,16],[53,16]],"t":[156,31,14]},{"k":"ring","p":[[55,16],[56,16],[57,16],[58,16],[59,16],[60,7],[60,16],[61,7],[61,8],[61,9],[61,10],[61,11],[61,12],[61,13],[61,14],[61,15],[61,16]],"t":[156,31,14]}],"tone":[-38,-38,20,38],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[991,15]],"KwAKAT0ACQFDAAMBQwADAUMAAwFDAAMBQwADARgAAgEIAAIBDQADAQ8AAwEHAAIBDwACAQgAAgENAAMBDwADAQYAAwEPAAIBCAACAQ0AAwEPAAMBBgADAQ8AAgEIAAIBDQADAQ4ABAEGAAMBDwACAQgAAgENAAMBDgAEAQYAAwEPAAIBCAACAQ0AAwEGAAIBBgABAQIAAQEGAAMBDwACAQgAEgEGAAEBCgABAQYAAwEPAAQBAQAyAQ8ANwEPAAIBAQAGAQEAAgENAAcBAQAOAQEABwH/AP8A/wCZAA=="]},"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[689,690],[988,1039],[620,690],[689,1039],[918,988],[993,1063],[1027,1097]],"seams":[],"caps":[[621,620],[917,918],[936,1006],[951,1021],[962,1032],[1078,1008],[1133,1063],[1167,1097]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,951,1021],[1,962,1032]],"arrivals":[[1021,1021],[1032,1032]],"gates":[]},{"lines":[[689,690],[988,990],[993,1039],[1060,1063],[620,690],[689,1039],[918,988],[990,1060],[993,1063],[1027,1097]],"seams":[],"caps":[[621,620],[917,918],[936,1006],[951,1021],[962,1032],[1078,1008],[1133,1063],[1167,1097]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,951,1021],[1,962,1032]],"arrivals":[[1021,1021],[1032,1032]],"gates":[]}]}},
"160": {"n":"时计塔 · 塔顶","w":60,"h":30,"g":"Iw8BBgEAAQY5DwEGAQABBjkPAQYBAAEGOQ8BBgEAAQY5DwEGAQABBjkPAQYBAAEGOQ8BBgEAAQY5DwEGAQABBjkPAQYBAAEGOQ8BBgEAAQY5DwEGAQABBjkPAQYBAAEGOA8BCgEEAQABAgEMMw8BCgMIAQQBDwEAAQ8BAgMIAQwvDwEGBA8DAAQPAQYvDwEGCwABBi8PAQYBAAEKBwgBDAEAAQYdDwEKAwgBDA0PAQYBAAEGBw8BBgEAAQYdDwEGAg8BAAEGDQ8BBgEAAQYHDwEGAQABBh0PAQYCDwEAAQYNDwEGAQABBgcPAQYBAAEGHQ8BBgMPAQYNDwEGAQABAgEMBg8BBgEAAQYdDwEGAwABBg0PAQYBAAEPAQYGDwEGAQABBh0PAQYDAAEGDQ8BBgIAAQYGDwEGAQABBh0PAQYDAAEGDQ8BAgEMAQABBgYPAQYBAAEGHQ8BBgMAAQYODwEGAQABBgYPAQYBAAEGHQ8BBgMAAQYODwEGAQABBgYPAQYBAAEGHQ8BBgMAAQYODwEGAQABBgYPAQYBAAEGHQ8BAgEMAQABCgEEDg8BBgEAAQYGDwEGAQABBh4PAQYBAAEGDw8BBgEAAQYGDwEGAQABBh4PAQYBAAEGDw8BBgEAAQYGDwEGAQABBhEP","v":"JAABATsAAQE7AAEBOwABATsAAQE7AAEBOwABATsAAQE7AAEBOwABATsAAQE7AAEBOwABATsAAQE6AAMBNQALATEAAQEJAAEBMQABAQkAAQExAAEBCQABATEAAQEJAAEBMQABAQkAAQEfAAMBDwABAQkAAQEfAAMBDwACAQgAAQEfAAMBEAABAQgAAQEfAAMBEAABAQgAAQEfAAMBEAABAQgAAQEfAAMBEAABAQgAAQEgAAEBEQABAQgAAQEgAAEBEQABAQgAAQEgAAEBEQABAQgAAQESAA==","fire":[],"ports":[[159,14,29,41,14],[160,14,21,32,28],[160,32,29,14,21],[158,41,29,23,1],[43,36,0,15,43]],"doorInfo":[{"cells":[[14,29,41,14,0]],"branch":""},{"cells":[[14,21,32,28,8]],"branch":"","mechanism":"clock"},{"cells":[[32,29,14,21,0]],"branch":""},{"cells":[[41,29,23,1,0]],"branch":""},{"cells":[[36,0,15,43,0]],"branch":""}],"falls":[],"controls":[[13,20,"clock"]],"guideSites":[[13,20,"塔顶密码输入处","160/13","沿外壁向塔顶入口走，进屋到画作旁边，调查输入处并输入 1852。"],[37,14,"巴纳伊的召唤书","160/18","塔顶密码为 1852。进巢穴迎战贾布加布前，先在塔顶召唤。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[875,877],[931,935],[937,941],[1273,1274],[1351,1352],[96,876],[875,935],[877,937],[931,1351],[941,1721],[1274,1694],[1352,1712]],"seams":[],"caps":[[36,96],[1213,1273],[1754,1694],[1772,1712],[1781,1721]],"jumps":[],"fires":[],"sites":[[1213,1273],[1213,1273],[877,877]],"destinations":[[0,1754,1694],[1,1274,1274],[2,1772,1712],[3,1781,1721],[4,36,96]],"arrivals":[[96,96],[1274,1274],[1694,1694],[1712,1712],[1721,1721]],"gates":[1541]}]}},
"161": {"n":"无名之森 · 林地","w":140,"h":170,"g":"GwABBAQPAQIhAAEEBQ8BAi0AAQQEAAECKwABBAQPAQIhAAEEBQ8BAi0AAQQEAAECKwABBAQPAQIcAAEEBQ8FAAECLQABBAQAAQIrAAEEBA8BAhsAAQQGDwEAAQoDCC4AAQQEAAECKwABBAQPAQIaAAEEAg8GAAECMAABBAEPBAABAisAAQQBDwEAAg8BAhkAAQQCDwQAAQoCCDAAAQQCDwQAAQIXAAEEBA8BAg4AAQQBAAEPAgABAhkAAQQBDwUAAQIvAAEEBA8FAAECFgABBAUPAQINAAEEAg8CAAIPAQIYAAEEAQ8FAAECLwABBAMPBgABAhYAAQQFDwECDQABBAEPAwACDwECGAABBAYAAw8BAikAAQQGDwYAAQIVAAEEBA8CAAEPAQIMAAEEAQ8EAAEPAQIVAAEEAw8GABAPAQIaAAEEBw8HAAECFQABBAEPBQABDwECDAABBAQAAg8BAhUAAQQDDwkAEA8BAhUAAQQHDwcAAQoBCBUAAQQCDwUAAg8BAgoAAQQBDwQAAQoBCBQAAQQFDxYABA8BAhQAAQQEDwkAAQoXAAEEAQ8EAAIPAQABDwECCgABBAEPBAABAhEAAQQGDwMAAQ8YAAIPAQISAAEEAw8LAAECFwABBAEPBwABDwECCQABBAIPBAABAg8AAQQIDwYAAw8QAAIPAQADDwECDQABBAUPCwABDwEAAQ8BAhYAAQQJAAECCAABBAIPBQABAg0AAQQIDxIAAQ8BAAEKAQwKAAIPAQIMAAEEBQ8NAAsPAQILAAEEAQ8BAAIPBgABAggAAQQCDwUAAQIMAAEEBQ8YAAECAQABDAEAAg8HAAEPAQILAAEEBQ8PAAoPAQILAAEEAQ8JAAECCAABBAEPBgABAgoAAQQFDxkAAQ8BAgIAAQwGAAIPAgABAgsAAQQBDwEAAg8aAAECCwABBAMPBwABAggAAQQHAAQPAQIBAAEECA8cAAECAwABDAkAAQIKAAEEAg8dAAECCwABBAcAAg8BAAECCQABDAIAAQ8DAA4PGwABDwEAAQIEAAUIAQwDAAEPAQIJAAEEAQ8MAAEPAgABDwIAAQoBDAoAAQILAAEECQABDwECCQABBAYADA8NAAMPDgABCgsAAQwCAAEPAQIHAAEEAw8RAAEKAgACCAEMBgABCgwAAQQKAAECCQABBAoAAw8jAAECDAABDAEAAQ8BAgcAAQQCDxAAAQoBCAYAAggBDAMAAQIMAAEEAg8IAAEPAQIGAAEEAg8aAAEPFQABAgwAAQQCAAECBwABBAIPEAABAgkAAQQDAAECDAABBAoAAg8BAgMAAQQEDw0AAg8JAAEKAQwDAAEPDQADDwIAAQIMAAEEAgABAgYAAQQBDxIAAQIJAAEEAwABAg0AAQwDAAIPBAALDwIAAQ8TAAEKAQgCAAEIAQwBDwwAAQ8GAAECDAABBAIAAQ8BAgQAAQQCDxEAAQ8BAgkAAQQDAAECDQABBAcAAg8BAAgPCQABDwwAAQoBCAYAAQgBDAoAAQ8BAAEPBAABCg0AAQQCAAEPAQIEAAEEAg8DAAIPCAACDwIAAQoKAAEEAwABAg4AAQwIAAEPAQAFDxYAAQoBCAoAAQgBDAUAAQoJCA4AAQQCAAIPAQICAAEEAg8RAAEKCwABBAMAAQIPAAEMHgACDwIAAQoBCA0AAQQFAAECFAABBAMPAgACDwECAgABBAEPAgACDwIAAQ8CAAIPBgABDwECCwABBAMAAQIPAAEEAg8aAAEPBAABCg0AAQQCDwUAAQITAAEEBA8DAAIPAQIBBAIPEgABAgsAAQQDAAECEAABCAEMAgABDwwAAg8OAAECDAABBAMPBQABAhEAAQQGDwQABA8SAAEKDAABBAMAAQISAAgIAQwVAAEKDQABBAMPBQACDwECDQABBAgPBQACDwIAAg8KAAIPAgABCg0AAQQDAAECGwABDAMAAQoDCAEMAgACDwgAAQINAAEEAQ8HAAUPAQIIAAEEBw8MAAIPBAACDwUAAQoCCA4AAQQDAAECHAADCAQAAQQMAAECDAABBAIPBAABDwIAFQ8VAAEKBAgRAAEEAwADDwECIAABBAgAAg8BCgEIDAABBAIPCAATDwkAAg8IAAIPAQABChYAAQQDAAMPAQIgAAEECgABAgsAAQQEDwoADw8UAAIPAQoBCBUAAQQCDwYAAQIgAAEECQABCgsAAQQFDwYAAQ8FAAsPCAACDwUAAw8EAAEKAQgXAAEEAg8GAAECIAABBAIPBwABAgoAAQQFDwUAAQ8WAAEKBwgBDAEABA8BCgMIFwABBAIPCAABAiAAAQQDDwEABA8BCgUAAQQKDwMAAQ8XAAEKAQgJAAUIGwABBAIPCAABAhsAAQQDDwECAQQIAAECBQABBAgPCQABDw8AAg8BCgEIKQABBAIPBwACDwEAAQIaAAEEBA8BAgEEBwABCgYAAQQHDxMAAQoICCkAAQQEDwkAAQoZAAEEBg8BAgEEBgABCgcAAQQDDxMAAQoDCDEAAQQFDwgAAQoZAAEEBQ8CAAECAQQFAAEKCAABBAEPBQABCgIIAQwMAAECNAABBAEPAgACDwgAAQIXAAEEBQ8CAAEPAQACDwUAAQIIAAEEAQ8BAAIPAQoBCAMAAQQKAAIPAQIyAAEEAg8DAAIPBwABChcAAQQEDwUAAw8FAAECCQAECAUAAQQMAAECMQABBAMPAwACDwYAAQoXAAEEBA8DAAMPAQAEDwEAAg8BAgIAAQQDDwECCwABBAwAAQIwAAEEAg8FAAIPAQoFCBgAAQQCDwUAAQ8CAAIPBgABAgIAAQQEDwECCgABBAwPAQIuAAEEAw8FAAEKAggeAAEEAg8BAAIPAgADDwEAAQ8FAAEKAwABBAUPAQIJAAEEDA8BAi4AAQQCDwYAAQIfAAEEAQ8FAAcPBAABCgMAAQQBDwQAAg8BAggAAQQMDwECLgABBAgAAQIfAAEEBA8EAAUPAgACDwECAgABBAIPBQABDwECCAABBAwPAQItAAEEAQ8GAAEPAQABAh8AAQQEDwIABw8EAAECAQABBAMPAgABDwMAAQIHAAEEDw8BAioAAQQCDwEAAQ8GAAECHwABBAcABQ8DAAIPAQIBBAMPBwABAgYAAQQRDwECKAABBAIPBgABCgIIIAABBA8ABg8GAAEKAQgGAAEEEw8BAiIAAQQHDwYAAQIiAAEEAg8CAAEPCgAFDwcAAQIHAAEEFA8BAh4AAQQJDwQAAQoBDAEAAQIiAAEEDgAFDwgAAQIGAAEEFw8BAhwAAQQIDwQAAQoBAAEEAQABAiIAAQQIAAYPAQACDwEAAQ8IAAECBQABBAUPDAAHDwECHAABBAMPAQACDwUAAQoCAAEEAQABAiMAAQwHAAMPAQADDwEAAw8IAAECBQABBAQPDwAHDwECGQABBAEPCwABAgIAAQQBAAUPAQIeAAEEAwACDwIAAQ8BAAkPBAABDwMAAQIEAAEEBA8NAAIPAgAGDwECGAABBAIPAwABCgcIAwABBAEABQ8BAh4AAQQHAAsPCAABAgQAAQQDDxMABQ8BAhUAAQQFDwMAAQIKAAEEAQAFDwECHgABBAkACQ8IAAECBAABBAMPCQABCgEIAQwIAAQPAQIVAAEEBA8EAAwPBgACDwECHQABDAUAAg8EAAIPDAABAgQAAQQCDwkAAQoDAAEMCQACDwECFQABBAMPBQAMDwYAAg8BAh0AAQQBAAIPFgABAgQAAQQBDwgAAQ8BAAECBAAECAEMBAACDwECFAABBAEPCAAMDwYAAw8BAh0AAQwPAAEKAQwHAAECAgABBAMPCgABAgkAAQwFAAECEwABBAIPEAABDwsAAg8BAh0AAQwGDwgAAQIBBAcAAQICAAEEAg8LAAECCgABDAQAAQIMAAEECQ8cAAIPAQIdAAEEBAACDwYAAg8BAgEEBwABAgIAAQQCDwsAAQIKAAEEBAAIDwECAQQMDwUAAQ8NAAEPAwABDwYAAQ8BAh0AAQQBDwIAAQ8BAAEPAwACDwMAAQIBBAcAAQICAAEEDQABDwECCQABBBkPGgABDwUAAQ8BAh0AAQwFDwMABA8BCgEAAQQHAAECAgABBAUAAQ8HAAEPAQIJAAEEBAAODycAAQ8BAh0AAQQFDwMAAg8BAAEPAQICAAEMBAABCgEIAwABBA0AAQ8BAgkAAQQMAAIPFQABDwEAAQoBDAIAAQ8PAAEPAQIdAAEEAgACDwQAAw8BAAECAgABBAMAAQoGAAEMDQABAgoAAQwTAAEPBQABDwUAAQ8DAAEKAgABDA0AAQ8EAAECHQABBAgAAw8BCgMAAQQDAAECBgABBA0AAQIKAAEEBAABDx0AAQoEAAEMCAABDwgAAQIdAAEECAACDwEKBAABBAMAAQIHAAEMCAABDwMAAQILAAEMCAABDxIAAQ8EAAEKBQABBBEAAQIeAAEMBwACDwECBAABBAMAAQIHAAEEDAABDwECCwABDB4AAQoGAAEEEAABCh8AAQQJAAECBAABBAMAAQIHAAEEDAABDwECCwABBBUAAQ8IAAECBgABBAMAAQ8MAAECHwABBAIAAQ8GAAECBAABBAMAAQIHAAEEDAADDwECCQABBBEAAQ8BAAEPAQACDwEKAQgBDAQAAQIGAAEEEAABAh8AAQQJAAECBAABBAMAAQIHAAEEDQACDwECCgABDBEAAQoECAIAAQQEAAECBgABBA0AAg8BAAECHgABBAEPBgABDwIAAQIDAAEEAQ8DAAIPAQIFAAEEDQACDwECCgABBAIAAQ8IAAEPBAABCgcAAQQCDwEAAQ8BAgYAAQQBAAEPBgABDwcAAQIeAAEEAQ8JAAECAgABBAIPAwADDwECBAABBA0AAg8BAgoAAQQHAAEPCAABAgcAAQQCDwEAAQ8BAgcAAQgBDA4AAQIdAAEEAg8JAAECAgABBAEPBgABDwECBAABBAUPAQAJDwECCgABBBAPAQIHAAEEAg8BAAEPAQIIAAEEDg8BAhUAAQQJDwIAAQ8HAAECAgABBAgAAQ8BAgMAAQQNAAIPAQIKAAEEEA8BAgcAAQQCDwEAAQ8BAggAAQQODwECFQABBAEPAQAFDwEAAQ8KAAECAgABBAEAAg8BAAIPAgABDwECAwABBA8AAQIKAAEEEA8BAgcAAQQCDwEAAQ8BAggAAQQODwECFAABBAMPAQADDwEAAg8HAAEPAgABAgIAAQQGAAIPAQABDwECAgABBAIAAg8LAAMPAQIHAAEEEA8BAgcAAQQCDwEAAQ8BAggAAQQODwECFAABBAoPCgABAgIAAQQJAAEPAQICAAEEAg8FAAMPBQAEDwECBgABBBAAAQIHAAEEAg8BAAEPAQIIAAEEDgABAhQAAQQFDwEABA8DAAEPBQABCgMAAQQCDwcAAQ8BAgIAAQQLAAIPAgAEDwECBgABBAEPBgABCgYIAQwBAAECBwABBAIPAQABDwECCAABBA4AAQIUAAEEBQ8BAAQPCAABCgQAAQQKAAECAgABBAUAAg8IAAIPAQABDwECBwABDAYAAQIGAAEEAQAHDwECAQQEAAECBwABBAEPDAABCgEIFQABBBAAAQoBCAUAAQQJAAUPAgABDwgAAw8FAAEPAQIGAAEEAg8EAAIPAQIEAAEEAQAJDwQAAQIGAAEEAg8LAAEKFwABBAgABQ8BAAEKAQgGAAEEAQ8CAAEPBgAHDw4AAg8BAAEPAQIGAAEEBgADDwECAwABBAEACQ8EAAECBAABBAQPCwABAhcAAQQIAAUPAQABAgcAAQQBDwIAAQ8HAAQPBAADDwIAAg8BAAEPBgACDwECAwABBAIPBAAIDwECAQQIAAIPAgACDwECAgABBAUPCwABChgAAQQIAAIPAQACDwEAAQIHAAEEAQ8CAAEPAQACDxYAAg8EAAgPCAAEDwECAQQGAAIPBAAKDwwAAQIZAAEMBwACDwIAAQ8BAAECBwABBAIPBQABDwQAAg8OAAIPBQAIDwcAAQ8BAAMPAQIBBA4ABg8OAAECGgANCAgAAQQBDwYAAQ8JAAIPAwACDwkAAg8BAAUPCgABDwMAAQIBAAIIAQwLAAQPAgACDwYAAQ8FAAECMAABDAYAAQ8CAAIPAwABDwkAAQ8FAAIPAgADDwUAAw8EAAEPAgACDwECBAABDAUAAg8XAAECMQABDAEAAg8WAAIPGgABAgUAAQwdAAEPAQIxAAEMAgACDwcAAQ8PAAIPAQACDwMAAg8LAAEPAgABDwECBgABDAUAAg8VAAIPAQIxAAEMGAABDxgAAQ8BAAECBgABBAIPDQABCgEIAQwKAAIPAQIyAAEMAwADDwEAAQ8pAAEKCAABCAEMDAABCgIAAQQCAAEPBAABDwMAAQ8BAjMAAQwEAAEPCAABDwkAAQ8TAAIPAQABCgEICwABCAEMAg8GAAEPAQoEAAEMCwABAjMAAQQEAAEPAgACDwgAAw8GAAEPEwABAg0AAQQCDwQAAw8BAgQAAQQLAAECNAABDAEAAQ8TAAIPBAABDxEAAQINAAEEAQ8FAAIPAQoFAAEECwABAjQAAQQOAAEPEAACDwUAAg8FAAECBAABBAMPAQIDAAEEAQ8GAAEPAQoGAAEECQABDwEAAQI1AAEMAwAEDxsAAg8FAAEPAgABAgMAAQQFDwECAQABBAIPBwABAgcAAQwKAAECNQABBAIAAQ8GAAIPBQABDwYAAw8PAAEPAgAODwMAAg8BCgIICAABBAIAAQ8HAAECHgABBAUPAQIRAAEMBQABDw0AAg8FAAIPAwABDwMAAg8DAAEPAgAFDwUABA8EAAEKCwABBAoAAQIdAAEEBw8BAhAAAQQIAAEPCAACDyoAAQILAAEECgABAhwAAQQIDwECEQABDAcAAQ8MAAIPDAACDwUAAQoDCAEMCQABDwEAAg8BAAECDAABDAUAAQ8DAAECGwABBAMPAQADDwEAAg8BAhAAAQQDAAMPCgADDwgAAQ8DAAIPBgABCgEIBQABDAIAAg8IAAEKDQABBAgAAQocAAEEBQ8BAAQPAQIQAAEEAQACDwcAAQ8CAAEPCAACDw4AAQoIAAEMBAACDwIAAQ8CAAECDQABBAgAAQIcAAEEAQ8IAAEPAQIRAAEMBwABDwQAAQ8KAAIPDAABAggAAQQLAAIPAQIKAAEEAQ8IAAECGwABBAEPAwABDwYAAQISAAEMDgABDwgAAw8FAAEPBAABAgkAAQwKAAQPAQIIAAEEAQ8CAAIPBAABDwECGgABBAEPAQABDwgAAQITAAQIAQwCAAMPBwABDwoAAg8DAAIPAQABAgkAAQQCDwEABA8BAAIPAgACDwECCAABBAEPCAABDwECGQABBAIPBQABDwEAAg8BAAECGAABCAEMHAABCgoAAQQBDwsAAw8BAgcAAQQJAAEPAQIZAAEEAw8CAAEPBgABAhoAAggBDAQAAQoDCAEMAgACDwUAAw8DAAEPAQIJAAEEAg8JAAIPAQADDwECBgABBAoAAQ8BAhgAAQQCDwgAAQ8BAAECHAABBAQAAQIEAAIIAQwDAAIPBgABCgEICQABBAMPAwABDwkAAw8BAgUAAQQKAAEPAQIYAAEEAg8EAAEPAgABDwIAAQIcAAEEBAABAgcAAggBDAYAAQoBCAkAAQQEDwcAAQ8HAAIPAQIFAAEEAQACDwcAAQ8BAhgAAQQDDwgAAQodAAEEBAABAgoABggKAAEEBA8JAAEKAQwGAAEPAQIFAAEECwABAhgAAQQCDwQAAQ8EAAECHQABBAQAAQIaAAEEAw8EAAIPAwABCgIAAQwBAAEPBAABDwECBAABBAEPAQACDwMAAg8CAAMPAQIVAAEEAQ8BAAEPCAABAh0AAQQEDwECGQABBAIPCQABCgEIBAABDAIAAg8BAAEPAQIEAAEEBgABDwQAAw8BAhYAAQgBDAMAAQ8FAAECHQABBAQAAQIYAAEEAg8BAAIPBAABCgIIBwABDAQAAg8BAgQAAQwKAAMPAQIXAAEEAg8DAAEPAQABDwEAAQIdAAEEBAACDwECFAABBAQPBgABCgoAAQQFAAEPAQIFAAEMBgACDwEAAw8BAhcAAQQCDwYAAQ8BAh0AAQQEAAkPAQILAAEEBQ8GAAEKCwABBAMAAQ8BAAEPAQIFAAEEAgABDwYAAw8BAhcAAQQCDwEAAQ8BAAEPAwABAh4AAQwFAAgPAQIIAAEEBg8GAAEKDQABDAIPAwABAgYAAQwLAAECFwABBAgAAQ8BAh4AAQQFABYPBgABCgEIDwAFCAgAAQwKAAECFwABBAEAAQ8BAAIPAQABDwIAAQIBBBAPAQIMAAEEAwACDwcADQ8IAAECHQABBAYABA8BAhcAAQQIAAEPAQIBBBAPAQIMAAEEAg8LAAoPAgACDwYAAQILAAEEBQ8BAgsAAQQBAAEPAQABDwYAAQIXAAEEBQABDwMAEg8BAgwAAQQCDwMAAQ8EAAEPFgABAgoAAQQGDwECCwABBAgAAg8BAhgAAQwCAAEPBAALDwIAAQ8BAAQPAQILAAEEAQ8IAAEPBQABDxIAAQIKAAEEAQ8FAAECDAABDAkAAQIYAAEEAQABDwQABg8LAAMPAQIKAAEEAg8DAAEPAgABDwQAAQ8GAAEPAQABCgMIAQwDAAIPAwABAgoAAQQBDwUAAw8BAgkAAQQBAAIPBQABDwECGQABDAEAAQ8GAAIPAQABDwQAAQ8HAAEKCwABBAEPDgABDwUAAQoFAAEMBwABAgoAAQQGAAMPAQIJAAEEBwABCgEIGgABBBMAAg8DAAECCwABBAIAAg8DAAEPAwABDwcAAQ8BCgcAAQwGAAECCgABBAkAAQIIAAEEAQ8FAAEPAQABAhwAAQwDDwUAAQ8OAAECCwABBBEAAQ8CAAECCAABDAMAAw8BAgcAAQQCDwMAAQ8EAAEKCQABBAEPBwABAhwAAQQDDwMAAQ8DAAEPBAABDwMAAg8BAAEKDQABCAEMBwABDwMAAQ8CAAEPAgABCgkAAQQFAAIPAQIEAAEEBA8HAAEKCgABBAEAAQ8FAAEKHgABDAIAAQ8OAAIPAQABChAAAQgBDAIAAQ8KAAEPAQABAgoAAQwEAAwPBgABCgsAAQQGAAEKIAABDBMAAQISAAEMBgABDwIAAQ8EAAECBAABBAYPBQALDwYAAQIEAAEEBw8GAAECIQABDAYAAQ8DAAEPBwABAhMAAQwCAAEPBwABDwIAAQIDAAEEBw8GAAYPCAABCgEIBQABBAcPBgABAiIAAQgBDA8AAQoUAAEEBAABDwEAAQ8FAAEKBAABBAEPGQABCgYAAQQIDwYAAQIkAAIIAQwDAAEPBgABDwEAAQIUAAEEAQ8LAAECBAABBAoAAg8MAAEKAQgHAAEECA8GAAECJwABCAEMBwABDwIAAQIUAAEEBwABDwEKAwgFAAEECQAEDwMAAQoHCAgAAQQMDwEAAg8BAigAAQQIAAEKAQgTAAEEAg8IAAECCAABBAoAAg8CAAEKAQgPAAEEAw8NAA4PAQIbAAIIAQwDAAEKAQgRAAEEBg8IAAECCAABBAMAAQ8JAAEKEAABBAQPDQAQDxwAAQQBDwEAAQ8BAgwAAQQMDwgAAQIJAAEIAQwEAAEKBggQAAEEBA8OABAPHAABBAMAAQIMAAEECg8GAAEPAwABAgsABAgWAAEEBQ8OABAPGgABBAIPAwAEDwECCAABBAkPCQABCgEIJQABBAUPDwAQDxoAAQQDDwEABQ8BAggAAQQQAAEKAQgmAAEEBQ8FAAEKBAgBDBEABA8aAAEEAg8DAAYPAQIGAAEEAg8MAAEKAQgoAAEEBA8GAAECBQAECAEMEAAFDwECFAABBAIPAwAGDwECBwAOCCkAAQQEDwUAAQoBCAsAAggBDA0ABQ8BAhMAAQQEDwEABw8BAj4AAQQDDwUAAQoQAAkIAQwDAA4PAQIJAAEEAg8JAAQPAQIeAAEEAw8BAhkAAQQCDwYAAQIaAAMIDw8BAgUAAQQFDwkABA8BAhgAAQQLDwECFwABBAEPBgABCh4AEA8BAgEAAQQIDwsABA8BAhIAAQQRDwECCAABBAQPAQIEAAEEBA8GAAECIwAWDwsABA8BAhAAAQQqDwcAAQIjABUPDAAEDwECCwABBC8PBwABAh4AAQwNAAsPDwAgDwMAGw8HAAECHwABDA0ABw8FAAEKAQgBDAoAGg8LABkPBgABCiEAAQgBDAwAAw8HAAEKAwABCAEMCgAUDxEACg8EAAYPCAABCiQAAggBDBIAAQoGAAEIAQwIABIPLgABCigAAQgBDA4AAQoBCAkAAQwHAA0PMgABCisAAQwLAAEKAQgMAAEIAQwkAAEKCAgBDBYAAQIsAAEMCQABChAAAQwMAAEKBggBDA0AAQoBCAoAAQgBDAQAAQoPCC4AAQwGAAEKAQgSAAEIAQwIAAEKAQgIAAEMCQABCgIIDgAECD8AAQwEAAEKFgAICAsACQhVAAQI/wD/AP8A/wD/AP8A/wASAA==","v":"dwAEAYgABAFUAAUBLwAEAVQAAQEzAAQBTwAGATMABAFOAAQBNgAEAS8AAgEcAAUBNQAFAS4AAgEdAAUBNAAGAS0AAwEcAAYBNAAGARsAAgEQAAQBGwAGATMABwEYAAUBDwAEARwACQEuAAcBGgAFAQ8ABAEcABYBHgAJARoABAECAAEBDgAEARkAAwEBABgBGQALARoABwEOAAQBGQAGAQMAEAECAAEBFwALAQEAAQEZAAkBDAAFARcAEgEBAAEBAgAKARUADQEZAAEBAgAGAQwABQETABgBAwABAQIABwETAA8BGAAJAQsABgERABkBBQAGAQIAAgEOAAEBAgAaARAABwEKAAcBDwAcAQUACQEOAB0BDQAHAQIAAQELAAIBAQADAQ4AGwEBAAEBCwADAQ0ADAEBAAIBAQACAQIACgENAAkBDAAGAQwADQEDAA4BDQACAQ0AEQEGAAYBDgAKAQsACgEDACMBDgABAQwAEAELAAMBEAAIAQsAGgEBABUBDgACAQsAEAELAAMBDgAKAQsADQECAAkBAgADAQEADQEDAAIBDgACAQkAEgELAAMBDwADAQIABAELAAIBAQATAQcADAEBAAYBDgACAQkAEQEMAAMBDwAHAQsACQEBAAwBCgAKAQMABAEPAAIBCQADAQIACAECAAIBDAADARAACAEBAAEBBQAWAQ4ABQEZAAIBCAARAQ0AAwERAB4BAgACARAABQEZAAIBBwACAQIAAgEBAAIBAgAGAQ4AAwETABoBAQAEAREABQEZAAMBBgASAQ0AAwETAAIBAQAMAQIADgERAAUBGQAEAQQAEgEOAAMBHAAVARIABQEZAAUBAgACAQIACgECAAIBDwADAR0AAwEFAAIBAgAIARAABwEWAAwBAgAEAQIABQESAAMBJQAMARAABAEBAAIBFQAVARcAAwElAAgBEwAIARMACQECAAgBAgABARgAAwElAAoBEQAKAQ8AFAEcAAYBIgAJARIABgEBAAUBCwAIAQIABQEDAAQBHAAGASQABwERAAUBAQAWAQkAAQEiAAgBJQABARUAAwEBABcBLgAIASIACAEPAAkBAQAPATAABwECAAEBIgAHAQ8AEwE3AAkBIwAGAQwAEwE7AAgBJAAFAQsABQEEAAwBNwACAQIACAEeAAIBBAAFAQsAAQEIAAoBOAADAQIABwEdAAUBAwAFARQADAE2AAMBAgAGAR0AAwEIAAEBFgAMATQABQEjAAUBBQAGAVMABQEkAAEBAgACAQUABQFTAAYBIgAFAQcABAEGAAQBSAAIASUABAEFAAIBCAAFAUcABgEBAAEBJQACAQcABAEGAAIBAQADAUYAAQEBAAYBIQAHAQUAAwEHAAcBRQAGASQADwEGAAYBRwAGASYAAgEBAAoBBQAHAUYABAECAAEBJAAOAQUACAFFAAQBAwABASQACAELAAgBDAAMASgAAQECAAUBBAABASUABwELAAgBCwAPASMACwEEAAEBJQADAQIAAgELAAQBAQADAQoADQECAAIBIgADAQwAAQElAAcBCwAIAQkAEwEhAAMBDAABASUACQEJAAgBCQAJAQMACAEfAAQBDAAGASEABQECAAQBAgAMAQgACQEFAAkBHAAFAQwABgEhAAEBAgAWAQcACAEBAAEBCgAEARkACAEMAAYBIgAPAQIABwEHAAoBCwAFARcAEAEBAAsBJwAIAQIABwEGAAsBDAAEARcAHAEnAAYBBAAHAQYACwEMAAQBFgAFAQEADQEBAAMBAQAGASYAAwECAAMBAgAHAQQADQElABoBAQAFASUAAwEHAAcBBAAFAQEABwEMAAQBDgAnASUAAwEIAAQBBgANAQwADAECABUBAQABAQIAAgEBAA8BIAACAQIABAEIAAMBCAANAQwAEwEBAAUBAQAFAQEAAwEEAA0BAQAEAR8ACAEIAAMBCAANAQwABAEBAB0BBgAIAQEACAEfAAgBCAADAQkACAEBAAMBDQAIAQEAEgEBAAQBBwARASAABwEIAAMBCQAMAQ4AHgEIABABIQAJAQYAAwEJAAwBDgAVAQEACAEIAAMBAQAMASEAAgEBAAYBBgADAQkADAEOABEBAQABAQEAAQEFAAQBCAAQASEACQEGAAMBCQANAQ4AEQEIAAQBCAANAQIAAQEhAAYBAQACAQYAAwEJAA0BDgACAQEACAEBAAQBCwABAQkAAQEBAAYBAQAHASEACQEGAAMBCQANAQ4ABwEBAAgBCwABAQsADgEhAAkBBQAGAQwAAQEwAAEBOQACAQEABwEEAAgBBgANASkAAQE5AAoBBAABAQIAAQECAAIBBgAPAScAAQE5AAcBAQACAQQABgECAAEBBQACAQIACwEnAAEBOQAKAQQACQEHAAUBAwAFAQwAEAELAAEBCwAOARsAAQEEAAMBAQAFAQcABwEFAAsBAgACAQ0ABgEIAAEBCwABAQsADgEbAAEBBAAIAQYACgEEAAUBAgAIAQIAAQEKAAYBCAABAQkABAEKAAwBGAAQAQgACQEFAAIBAQAIAQMABQELAAQBCAABAQkABAEKAAsBGQAIAQUAAQEKAAIBAQAGAQcADgECAAEBCQAGAQgAAQEJAAQBCgALARkACAEFAAEBCgACAQEABwEEAAQBAwACAQIAAQEBAAYBCQAEAQoACAECAAIBCwALARoACAEFAAEBCgACAQEAAQECABYBAgAEAQgACAEGAAYBAgAEAQoADAEbAAcBBQABAQsABQEBAAQBAgAOAQIABQEIAAcBBwAOAQYADgEyAAYBAQAJAQIAAwECAAkBCAAKAQEAAwEFAAsBBAACAQIABgEBAAUBMgAGAQEAAgECAAMBAQAJAQEABQECAAIBAwAFAQMABAEBAAIBCAAFAQIAFwEzAAEBAgAWAQIAGgEHAB0BNAACAQIABwEBAA8BAgABAQIAAwECAAsBAQACAQkABQECABUBNQAYAQEAGAEMAA0BAwAKATYAAwEDAAEBAQApAQsADAEEAAIBAQAEAQEAAwE2AAQBAQAIAQEACQEBABMBAgABAREABgEHAAsBNQAEAQEAAgECAAgBAwAGAQEAEwERAAQBCQALATYAAQEBABMBAgAEAQEAEQEQAAUBCQALATYADgEBABABAgAFAQIABQEPAAYBCQAJAQEAAQE3AAMBBAAbAQIABQEBAAIBDwAHAQkACgE3AAIBAQAGAQIABQEBAAYBAwAPAQEAAgEOAAMBDgACAQEABwE4AAUBAQANAQIABQECAAMBAQADAQIAAwEBAAIBBQAFAQQABAENAAoBOAAIAQEACAECACoBDQAKATkABwEBAAwBAgAMAQIABQEFAAkBAQABAQIAAQEOAAUBAQADATkAAwEDAAoBAwAIAQEAAwECAAYBCAACAQIACAEPAAgBIwABARYAAQECAAcBAQACAQEACAECAA4BCgAEAQIAAgEBAAIBDwAIAR8ACAEUAAcBAQAEAQEACgECAAwBCgALAQ8ACAEeAAMBAQAGARQADgEBAAgBAwAFAQEABAELAAoBDwACAQIABAEeAAEBAQAIARkAAgEDAAcBAQAKAQIAAwECAAEBDQABAQQAAQECAAIBDQAIAR4ABQEBAAEBAgABARsAHAENAAsBDAAJAR8AAgEBAAYBHgAEAQUAAgECAAUBAwADAQ4ACQECAAEBCwAKAR0ACAEBAAEBHgAEAQgAAwECAAYBDwADAQEACQEKAAoBHQAEAQEAAgEBAAIBHgAEAQsABgEQAAcBAQAHAQkAAQECAAcBHgAIAR8ABAEgAAkBAgAGAQgACwEcAAQBAQAEAR8ABAEfAAQBAgADAQQAAQEBAAQBCAABAQIAAwECAAIBHQAIAUAACQEHAAIBAgABAQcABgEBAAQBHAADAQEABQEfAAQBHAABAQIABAELAAQBCAAKAR4AAwEBAAEBAQABAR8ABAEcAAYBDAAFAQgABgECAAEBHgAGASAABAEbAAYBDQADAQEAAQEIAAIBAQAGAR4AAQEBAAEBAQADASAABQEYAAYBEQADAQgACwEZAAgBIQAFARYABgEfAAoBGQABAQEAAQECAAEBAQACASAAAwECAAcBDQAIAR8ABgEdAAgBIwALAQoAAgECAAYBHwABAQEAAQEBAAYBGQAFAQEAAwEiAAMBAQAEAQEAFgEfAAgBHAACAQEABAELAAIBAQABARIACAEBAAUBAQASAQ0ABQEOAAkBGgABAQEABAEGAAsBEQADAQEAAgEBAAQBAQAGAQEAAQEFAAMBAgADAQ0ABQEOAAEBAgAFARwAAQEBAAYBAgABAQEABAEBAAcBDgAOAQEABQEHAAcBDAAGAQ4ABwEdABMBAgADAQ0AAgECAAMBAQADAQEABwEKAAYBDAAJAQsABQEBAAEBIQAFAQEADgENABEBAQACAQoAAwEOAAMBAQAEAQwABwEhAAMBAQADAQEABAEBAAMBAgABARAABwEBAAMBAQACAQEAAgELAAUBDAAHAQwAAQEBAAUBIAACAQEADgECAAEBEwACAQEACgEBAAEBDAAEAQwABgENAAYBIgATARQABgEBAAIBAQAEAQwABQELAAYBDQAGASMABgEBAAMBAQAHARUAAgEBAAcBAQACAQwABgEGAAgBDwAGASUADwEWAAQBAQABAQEABQEHABkBEAAGASgAAwEBAAYBAQABARcACwEGAAoBAgAMARIABgEqAAcBAQACARYABwELAAkBBAADAR0AAQEsAAgBGAAIAQoACgECAAIBFQANAS0AAwEaAAgBCgADAQEACQEWAA0BLgABARsACAEMAAQBHAAOAS0AAwEYAAYBAQADASwADgEtAAMBFwAJAS0ADwEuAAEBDwAQAS4ABQEGABEBIQADARAADAEvAAYBCwAQAR0AAwFKAAUBEAANAR4AAQFKAAUBGwADARsACQFEAAYBOQAJAUMABgE6AAsBQQAGAR8ABQEWAAsBQAAHAR8ABQEVAAwBQAAHASAADQELAA8BIAADARsABwEhAA0BBwAFAQMACgEaAAsBGQAGASQADAEDAAcBBgAKARQAEQEKAAQBBgAIASgAEgEJAAgBEgAuASsADgEMAAcBDQAyAS0ACwEQACQBCgAWAS4ACQESAAwBCAANAQ4ABAE/AAYBFgAIAQsACQFVAAQB/wD/AP8A/wD/AP8A/wCeAA==","fire":[[128,17]],"ports":[[45,0,147,38,45],[44,71,2,1,3],[44,121,0,11,23],[162,139,141,1,24]],"doorInfo":[{"cells":[[0,146,38,45,0],[0,147,38,45,0]],"branch":""},{"cells":[[71,2,1,3,6]],"branch":""},{"cells":[[119,0,11,23,0],[120,0,11,23,0],[121,0,11,23,0],[122,0,11,23,0]],"branch":""},{"cells":[[139,140,1,24,0],[139,141,1,24,0],[139,142,1,24,0]],"branch":""}],"falls":[{"k":"ring","p":[[98,72],[99,72]],"t":[0,0,9]},{"k":"ring","p":[[101,72]],"t":[0,0,9]},{"k":"ring","p":[[52,43],[53,43],[54,43],[55,43],[56,43],[57,43],[58,43],[59,43],[60,43],[61,43],[62,43],[63,43]],"t":[0,0,10]},{"k":"safe","p":[[46,74],[47,74],[48,74],[49,74],[50,74]],"t":[0,0,2]},{"k":"safe","p":[[52,74],[53,74],[54,74],[55,74],[56,74],[57,74],[58,74]],"t":[0,0,2]},{"k":"safe","p":[[53,112],[54,112],[55,112],[56,112]],"t":[0,0,2]},{"k":"safe","p":[[69,62],[70,62],[71,62],[72,62]],"t":[0,0,2]},{"k":"safe","p":[[118,132],[119,132],[120,132]],"t":[0,0,2]},{"k":"safe","p":[[122,132],[123,132]],"t":[0,0,2]}],"tone":[34,-34,-34,170],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[5727,15],[9856,15],[17883,15]],"dwAEAYgABAFUAAUBLwAEAVQAAQEzAAQBTwAGATMABAFOAAQBNgAEAS8AAgEcAAUBNQAFAS4AAgEdAAUBNAAGAS0AAwEcAAYBNAAGARsAAgEQAAQBGwAGATMABwEYAAUBDwAEARwACQEuAAcBGgAFAQ8ABAEcABYBHgAJARoABAECAAEBDgAEARkAAwEBABgBGQALARoABwEOAAQBGQAGAQMAEAECAAEBFwALAQEAAQEZAAkBDAAFARcAEgEBAAEBAgAKARUADQEZAAEBAgAGAQwABQETABgBAwABAQIABwETAA8BGAAJAQsABgERABkBBQAGAQIAAgEOAAEBAgAaARAABwEKAAcBDwAcAQUACQEOAB0BDQAHAQIAAQELAAIBAQADAQ4AGwEBAAEBCwADAQ0ADAEBAAIBAQACAQIACgENAAkBDAAGAQwADQEDAA4BDQACAQ0AEQEGAAYBDgAKAQsACgEDACMBDgABAQwAEAELAAMBEAAIAQsAGgEBABUBDgACAQsAEAELAAMBDgAKAQsADQECAAkBAgADAQEADQEDAAIBDgACAQkAEgELAAMBDwADAQIABAELAAIBAQATAQcADAEBAAYBDgACAQkAEQEMAAMBDwAHAQsACQEBAAwBCgAKAQMABAEPAAIBCQADAQIACAECAAIBDAADARAACAEBAAEBBQAWAQ4ABQEZAAIBCAARAQ0AAwERAB4BAgACARAABQEZAAIBBwACAQIAAgEBAAIBAgAGAQ4AAwETABoBAQAEAREABQEZAAMBBgASAQ0AAwETAAIBAQAMAQIADgERAAUBGQAEAQQAEgEOAAMBHAAVARIABQEZAAUBAgACAQIACgECAAIBDwADAR0AAwEFAAIBAgAIARAABwEWAAwBAgAEAQIABQESAAMBJQAMARAABAEBAAIBFQAVARcAAwElAAgBEwAIARMACQECAAgBAgABARgAAwElAAoBEQAKAQ8AFAEcAAYBIgAJARIABgEBAAUBCwAIAQIABQEDAAQBHAAGASQABwERAAUBAQAWAQkAAQEiAAgBJQABARUAAwEBABcBLgAIASIACAEPAAkBAQAPATAABwECAAEBIgAHAQ8AEwE3AAkBIwAGAQwAEwE7AAgBJAAFAQsABQEEAAwBNwACAQIABAEBAAMBHgACAQQABQELAAEBCAAKATgAAwECAAcBHQAFAQMABQEUAAwBNgADAQIABgEdAAMBCAABARYADAE0AAUBIwAFAQUABgFTAAUBJAABAQIAAgEFAAUBUwAGASIABQEHAAQBBgAEAUgACAElAAQBBQACAQgABQFHAAYBAQABASUAAgEHAAQBBgACAQEAAwFGAAEBAQAGASEABwEFAAMBBwAHAUUABgEkAA8BBgAGAUcABgEmAAIBAQAKAQUABwFGAAQBAgABASQADgEFAAgBRQAEAQMAAQEkAAgBCwAIAQwADAEoAAEBAgAFAQQAAQElAAcBCwAIAQsADwEjAAsBBAABASUAAwECAAIBCwAEAQEAAwEKAA0BAgACASIAAwEMAAEBJQAHAQsACAEJABMBIQADAQwAAQElAAkBCQAIAQkACQEDAAgBHwAEAQwABgEhAAUBAgAEAQIADAEIAAkBBQAJARwABQEMAAYBIQABAQIAFgEHAAgBAQABAQoABAEZAAgBDAAGASIADwECAAcBBwAKAQsABQEXABABAQALAScACAECAAcBBgALAQwABAEXABwBJwAGAQQABwEGAAsBDAAEARYABQEBAA0BAQADAQEABgEmAAMBAgADAQIABwEEAA0BJQAaAQEABQElAAMBBwAHAQQABQEBAAcBDAAEAQ4AJwElAAMBCAAEAQYADQEMAAwBAgAVAQEAAQECAAIBAQAPASAAAgECAAQBCAADAQgADQEMABMBAQAFAQEABQEBAAMBBAANAQEABAEfAAgBCAADAQgADQEMAAQBAQAdAQYACAEBAAgBHwAIAQgAAwEJAAgBAQADAQ0ACAEBABIBAQAEAQcAEQEgAAcBCAADAQkADAEOAB4BCAAQASEACQEGAAMBCQAKAQEAAQEOABUBAQAIAQgAAwEBAAwBIQACAQEABgEGAAMBCQAMAQ4AEQEBAAEBAQABAQUABAEIABABIQAJAQYAAwEJAA0BDgARAQgABAEIAA0BAgABASEABgEBAAIBBgADAQkADQEOAAIBAQAIAQEABAELAAEBCQABAQEABgEBAAcBIQAJAQYAAwEJAA0BDgAHAQEACAELAAEBCwAOASEACQEFAAYBDAABATAAAQE5AAIBAQAHAQQACAEGAA0BKQABATkACgEEAAEBAgABAQIAAgEGAA8BJwABATkABwEBAAIBBAAGAQIAAQEFAAIBAgALAScAAQE5AAoBBAAJAQcABQEDAAUBDAAQAQsAAQELAA4BGwABAQQAAwEBAAUBBwAHAQUACwECAAIBDQAGAQgAAQELAAEBCwAOARsAAQEEAAgBBgAKAQQABQECAAgBAgABAQoABgEIAAEBCQAEAQoADAEYABABCAAJAQUAAgEBAAgBAwAFAQsABAEIAAEBCQAEAQoACwEZAAgBBQABAQoAAgEBAAYBBwAOAQIAAQEJAAYBCAABAQkABAEKAAsBGQAIAQUAAQEKAAIBAQAHAQQABAEDAAIBAgABAQEABgEJAAQBCgAIAQIAAgELAAsBGgAIAQUAAQEKAAIBAQABAQIAFgECAAQBCAAIAQYABgECAAQBCgAMARsABwEFAAEBCwAFAQEABAECAA4BAgAFAQgABwEHAA4BBgAOATIABgEBAAkBAgADAQIACQEIAAoBAQADAQUACwEEAAIBAgAGAQEABQEyAAYBAQACAQIAAwEBAAkBAQAFAQIAAgEDAAUBAwAEAQEAAgEIAAUBAgAXATMAAQECABYBAgAaAQcAHQE0AAIBAgAHAQEADwECAAEBAgADAQIACwEBAAIBCQAFAQIAFQE1ABgBAQAYAQwADQEDAAoBNgADAQMAAQEBACkBCwAMAQQAAgEBAAQBAQADATYABAEBAAgBAQAJAQEAEwECAAEBEQAGAQcACwE1AAQBAQACAQIACAEDAAYBAQATAREABAEJAAsBNgABAQEAEwECAAQBAQARARAABQEJAAsBNgAOAQEAEAECAAUBAgAFAQ8ABgEJAAkBAQABATcAAwEEABsBAgAFAQEAAgEPAAcBCQAKATcAAgEBAAYBAgAFAQEABgEDAA8BAQACAQ4AAwEOAAIBAQAHATgABQEBAA0BAgAFAQIAAwEBAAMBAgADAQEAAgEFAAUBBAAEAQ0ACgE4AAgBAQAIAQIAKgENAAoBOQAHAQEADAECAAwBAgAFAQUACQEBAAEBAgABAQ4ABQEBAAMBOQADAQMACgEDAAgBAQADAQIABgEIAAIBAgAIAQ8ACAEjAAEBFgABAQIABwEBAAIBAQAIAQIADgEKAAQBAgACAQEAAgEPAAgBHwAIARQABwEBAAQBAQAKAQIADAEKAAsBDwAIAR4AAwEBAAYBFAAOAQEACAEDAAUBAQAEAQsACgEPAAIBAgAEAR4AAQEBAAgBGQACAQMABwEBAAoBAgADAQIAAQENAAEBBAABAQIAAgENAAgBHgAFAQEAAQECAAEBGwAcAQ0ACwEMAAkBHwACAQEABgEeAAQBBQACAQIABQEDAAMBDgAJAQIAAQELAAoBHQAIAQEAAQEeAAQBCAADAQIABgEPAAMBAQAJAQoACgEdAAQBAQACAQEAAgEeAAQBCwAGARAABwEBAAcBCQABAQIABwEeAAgBHwAEASAACQECAAYBCAALARwABAEBAAQBHwAEAR8ABAECAAMBBAABAQEABAEIAAEBAgADAQIAAgEdAAgBQAAJAQcAAgECAAEBBwAGAQEABAEcAAMBAQAFAR8ABAEcAAEBAgAEAQsABAEIAAoBHgADAQEAAQEBAAEBHwAEARwABgEMAAUBCAAGAQIAAQEeAAYBIAAEARsABgENAAMBAQABAQgAAgEBAAYBHgABAQEAAQEBAAMBIAAFARgABgERAAMBCAALARkACAEhAAUBFgAGAR8ACgEZAAEBAQABAQIAAQEBAAIBIAADAQIABwENAAgBHwAGAR0ACAEjAAsBCgACAQIABgEfAAEBAQABAQEABgEZAAUBAQADASIAAwEBAAQBAQAWAR8ACAEcAAIBAQAEAQsAAgEBAAEBEgAIAQEABQEBABIBDQAFAQ4ACQEaAAEBAQAEAQYACwERAAMBAQACAQEABAEBAAYBAQABAQUAAwECAAMBDQAFAQ4AAQECAAUBHAABAQEABgECAAEBAQAEAQEABwEOAA4BAQAFAQcABwEMAAYBDgAHAR0AEwECAAMBDQACAQIAAwEBAAMBAQAHAQoABgEMAAkBCwAFAQEAAQEhAAUBAQAOAQ0AEQEBAAIBCgADAQ4AAwEBAAQBDAAHASEAAwEBAAMBAQAEAQEAAwECAAEBEAAHAQEAAwEBAAIBAQACAQsABQEMAAQBAQACAQwAAQEBAAUBIAACAQEADgECAAEBEwACAQEACgEBAAEBDAAEAQwABgENAAYBIgATARQABgEBAAIBAQAEAQwABQELAAYBDQAGASMABgEBAAMBAQAHARUAAgEBAAcBAQACAQwABgEGAAgBDwAGASUADwEWAAQBAQABAQEABQEHABkBEAAGASgAAwEBAAYBAQABARcACwEGAAoBAgAMARIABgEqAAcBAQACARYABwELAAkBBAADAR0AAQEsAAgBGAAIAQoACgECAAIBFQANAS0AAwEaAAgBCgADAQEACQEWAA0BLgABARsACAEMAAQBHAAOAS0AAwEYAAYBAQADASwADgEtAAMBFwAJAS0ADwEuAAEBDwAQAS4ABQEGABEBIQADARAADAEvAAYBCwAQAR0AAwFKAAUBEAANAR4AAQFKAAUBGwADARsACQFEAAYBOQAJAUMABgE6AAsBQQAGAR8ABQEWAAsBQAAHAR8ABQEVAAwBQAAHASAADQELAA8BIAADARsABwEhAA0BBwAFAQMACgEaAAsBGQAGASQADAEDAAcBBgAKARQAEQEKAAQBBgAIASgAEgEJAAgBEgAuASsADgEMAAcBDQAyAS0ACwEQACQBCgAWAS4ACQESAAwBCAANAQ4ABAE/AAYBFgAIAQsACQFVAAQB/wD/AP8A/wD/AP8A/wCeAA=="]},"guideSites":[[120,41,"砍倒木头（搭起独木桥）","161/33","从无名之森篝火 (128, 17) 向西、南绕行林地到达 (120, 41)，调查并选择砍倒木头，东侧 (121~122, 41) 随即搭起连通篝火区的独木桥。"]],"landmarks":[[120,41,"砍倒木头（连通篝火捷径）"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[259,261],[347,350],[622,627],[761,762],[2206,2220],[2345,2346],[2360,2368],[2482,2485],[2621,2622],[2838,2861],[2900,2901],[2971,2978],[3178,3180],[3597,3598],[3736,3737],[4015,4016],[4154,4155],[4284,4294],[4370,4371],[4423,4424],[4561,4563],[4699,4701],[4837,4839],[4959,4977],[5098,5099],[5209,5210],[5858,5860],[6136,6138],[6186,6189],[6275,6276],[6414,6415],[6552,6554],[6885,6886],[6971,6972],[7020,7025],[7250,7251],[7389,7390],[7476,7478],[7527,7529],[7661,7667],[7896,7907],[8000,8002],[8047,8048],[8080,8081],[8142,8145],[8188,8190],[8219,8220],[8285,8295],[8455,8456],[8470,8471],[9031,9032],[9172,9180],[9320,9328],[9468,9479],[10039,10041],[10268,10275],[10688,10695],[10955,10957],[11097,11100],[11109,11110],[11439,11441],[11668,11669],[11800,11801],[11806,11808],[11941,11946],[11949,11952],[12139,12141],[12372,12373],[12701,12715],[12840,12841],[13353,13354],[13399,13400],[13538,13539],[13817,13818],[13914,13915],[14059,14097],[14195,14199],[15071,15072],[15094,15095],[15490,15491],[15629,15630],[15654,15655],[15768,15769],[15935,15937],[16015,16016],[16185,16188],[16324,16325],[16463,16464],[16497,16498],[16601,16603],[16856,16866],[17006,17021],[17058,17059],[17479,17480],[18039,18040],[18459,18463],[18871,18883],[19150,19151],[19429,19430],[19568,19569],[19583,19595],[19707,19708],[19735,19738],[19846,19847],[19985,19986],[20124,20125],[20263,20264],[20542,20543],[20581,20584],[20724,20733],[20745,20759],[20873,20874],[20882,20885],[21014,21015],[21019,21022],[21039,21041],[21099,21102],[21155,21159],[21200,21239],[21335,21340],[21461,21475],[259,2219],[347,627],[622,762],[761,4961],[2206,2346],[2220,2360],[2345,2485],[2482,2622],[2621,2901],[2838,2978],[2900,3180],[2971,4371],[3178,3598],[3597,3737],[3736,4016],[4015,4155],[4154,4294],[4284,4424],[4370,5210],[4423,4563],[4561,4701],[4699,4839],[4837,4977],[4959,5099],[5098,5938],[5209,6189],[5858,6138],[6136,6276],[6186,6886],[6275,6415],[6414,6554],[6552,6972],[6885,7025],[6971,7251],[7020,8000],[7250,7390],[7389,7529],[7476,8456],[7527,7667],[7661,8081],[7907,8047],[8002,8142],[8048,8188],[8080,8220],[8145,8285],[8190,8470],[8219,10039],[8295,10955],[8455,10275],[8471,8611],[9032,9172],[9180,9320],[9328,9468],[10040,11440],[10271,10691],[10690,11110],[10957,11097],[11100,11800],[11109,11949],[11439,12139],[11668,11808],[11801,11941],[11806,11946],[11952,12372],[12141,12841],[12373,13353],[12715,15095],[12840,13400],[13354,13914],[13399,13539],[13538,13818],[13817,14097],[13915,15595],[14059,14199],[14092,15072],[15071,15491],[15094,15654],[15490,15630],[15629,15769],[15655,15935],[15768,16188],[15937,16497],[16016,16856],[16185,16325],[16324,16464],[16463,16603],[16498,17058],[16601,17021],[16866,17006],[17059,17479],[17480,18040],[18039,18459],[18461,18881],[18871,19151],[18883,19583],[19150,19430],[19429,19569],[19568,19708],[19595,19735],[19707,19847],[19738,19878],[19846,19986],[19985,20125],[20124,20264],[20263,20543],[20542,21102],[20584,20724],[20733,20873],[20745,20885],[20759,21039],[20874,21014],[20882,21022],[21015,21155],[21019,21159],[21041,21461],[21099,21239],[21200,21340],[21335,21475]],"seams":[],"caps":[[120,260],[121,261],[351,350],[2508,2368],[6078,5938],[8751,8611],[10179,10039],[10181,10041],[10408,10268],[10415,10275],[15735,15595],[18599,18459],[18603,18463],[19879,19878],[20580,20581]],"jumps":[[10179,11439,"ring",10039,11439],[10181,11441,"ring",10041,11441],[6078,7478,"ring",5938,7478],[10408,10688,"safe",10268,10688],[10415,10695,"safe",10275,10695],[15735,16015,"safe",15595,16015],[8751,9031,"safe",8611,9031],[18599,18879,"safe",18459,18879],[18603,18883,"safe",18463,18883]],"fires":[[2508,2368]],"sites":[[5860,5860],[5860,5860]],"destinations":[[0,20580,20581],[1,351,350],[2,120,260],[2,121,261],[3,19879,19878]],"arrivals":[[260,260],[350,350],[19878,19878],[20581,20581]],"gates":[5860]}]},"gateNotes":[[121,41,"林地独木桥捷径","初访时此处阻断。从篝火 (128, 17) 向西、南绕行林地至西侧 (120, 41) 调查并砍倒木头后，此处搭起独木桥，篝火往南即可直接通向林地西半区与汉诺威废站方向。",[161,120,41]]]},
"162": {"n":"无名之森 · 林中支路","w":30,"h":30,"g":"EQABBAIPAQIVAAEEBw8BAhQAAQQLDwECDwABBAoPAQQEDwECDQABBAkAAQ8BBAUPAQIMAAEECg8BBAYPAQIJAAEEDA8BBAcPAQIIAAEEAg8KAAEEBw8BAggAAQQFDwMABQ8CAAUPAQIIAAEEBQ8DAAUPAgAFDwECCAABBAUPAwAFDwIAAw8BAAIPAQIHAAEEFAABDwECBwABBAIPEgABDwECCAABDAgABg8FAAEPAQIJAAEMBwAHDwQAAQ8BAgkAAQQHAAgPBAABAgcAAQQCDwcACA8EAAECBAABBAUPBwAFDwEAAg8EAAECCg8HAAMPCQABAgoPEwABAgoPEgABCgEACA8SAAEPAQoCAAUPAgABDxIAAQobAAEKAQgTAAEKCAgOAAEKBggPAAgIcAA=","v":"bgABAR0AAQEdAAEBHQABARMACwEWAAMBBQACARQAAwEFAAIBFAADAQUAAgEDAAEBCwAUAQwAEgELAAgBBgAFAQwABwEHAAQBDAAHAQgABAELAAcBCAAEAQsABwEFAAEBAgAEAQsABwEDAAkBCwATAQsAEgEKABIBCQACAQEAEgEEABgBBgAPAQ8ACAGOAA==","fire":[],"ports":[[161,0,24,138,141]],"doorInfo":[{"cells":[[0,23,138,141,0],[0,24,138,141,0],[0,25,138,141,0]],"branch":""}],"falls":[],"tone":[34,-34,-34,170],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[720,721]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,720,721]],"arrivals":[[721,721]],"gates":[]}]}},
"163": {"n":"前往库因兰德 · 车厢","w":40,"h":20,"g":"gAABBAIPBAABDwQAAQ8EAAEPBAACDwECDwABBAMPAQAEDwEABA8BAAQPAQAEDwECDwABBBcPAQIPAAEEAwACDwMAAg8DAAIPAwACDwMAAQINAAEEAg8DAAIPAwACDwMAAg8DAAIPAwACDwECCwABBAIPAwADDwIAAg8DAAIPAwACDwMAAg8BAgsAAQQBAAEPFwABDwEAAQILAAEEAQABDxcAAQ8BAAECDAABCAEMAwACDwMAAg8DAAIPAwACDwMAAQoBCA4AAQQDAAIPAwACDwMAAg8DAAIPAwABAg8AAQQDAAIPAwACDwMAAg8DAAIPAwABAg8AAQQRAAEPBQABAhAACggBDAEAAQoKCBsAAQQBAAECJgABCGMA","v":"+QADAQIAAwECAAMBAgADAQIAAwERAAMBAgADAQIAAwECAAMBAgADAREAAwEDAAIBAgADAQIAAwECAAMBEQAXAREAFwERAAMBAgADAQIAAwECAAMBAgADAREAAwECAAMBAgADAQIAAwECAAMBEQADAQIAAwECAAMBAgADAQIAAwERABEBAQAFARwAAQEnAAEBiwA=","fire":[],"ports":[[164,20,16,47,52]],"doorInfo":[{"cells":[[20,16,47,52,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[20,15]],"sources":[[45,16,10]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[660,620]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,660,620]],"arrivals":[[620,620]],"gates":[]}]}},
"164": {"n":"夜鬼之崖","w":55,"h":60,"g":"/w//D/8P/w//DyoPAQoCCBQPAQAdDwEKAQgDACAPAQoCCAEMBQ8BCggIBQAHDwEKAwgBDAgPAwAIDwEKBAAFCA4ABQ8BCgEIBQABDBEPAQoYAAMPAQoBCAgAAggBDAIPAQAGDwEABA8BAhgAAQ8BCgEIDAABBAEAAQ8BAAIPAgACDwEAAw8BChkAAQgOAAEEDAABCioAAQwBAAEPBgABDwEAAQorAAEECQABCi0AAQgBDAYAAQovAAEEBgABAi8AAQQGAAECLwABBAYAAQIvAAEEBgABAi8AAQQGAAECLwABBAEPBAABDwECLwABBAYAAQIvAAEEBgABAi8AAQQGAAECLwABBAYAAQIvAAEEAQ8EAAEPAQIvAAEEBgABAhIAAQQKDxIAAQQGAAECDwABBA0PEQABBAEPBgACDwECCwABBA8PEAABBAIPBgAFDwECBQABBBIPEAABBAMPBAAVDwIACA8QAAEEAg8GABEPBQAIDxAAAQQBDwkADQ8fAAEEDQARDwEABw8QAAEEAgABDw4AAg8QAAEKAggQAAEEIgABChMAAQQiAAECEwABBCEAAQoVACEIcwA=","v":"/wD/AP8A/wD/AP8AHAABAQYAAQEtAAEBAQABAQIAAgECAAEBLQAMASwAAQEBAAYBAQABAS0ACQEwAAYBMQAGATEABgExAAYBMQAGATEABgEyAAQBMgAGATEABgExAAYBMQAGATIABAEyAAYBMQAGATEABgExAAYBMgAEARUAAgEbAAYBEQAFARoACQENAA8BEQANAREAAQEYAAIBAQAOAQIAEAEUACIBFQAiARUAIQGqAA==","fire":[],"ports":[[46,22,31,14,21]],"doorInfo":[{"cells":[[21,31,14,21,8],[21,32,14,21,8],[22,31,14,21,8],[22,32,14,21,8]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"inlets":[{"points":[[47,52]],"sources":[[163,20,16]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1672,1673],[2773,2774],[2829,2831],[2886,2889],[2944,2948],[2951,2962],[3003,3006],[1673,2773],[2774,2829],[2831,2886],[2889,2944],[2907,2962],[2948,3003],[2951,3006]],"seams":[],"caps":[[1727,1672]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1727,1672]],"arrivals":[[2907,2907]],"gates":[]}]}},
"165": {"n":"女王城堡","w":39,"h":35,"g":"AQQlDwECAQQBDwIAHw8CAAEPAQIBBAEPAgAEDwEAFQ8BAAQPAgABDwECAQQBDwIAAQQIDw0ACA8BAgIAAQ8BAgEEAwABBAcPDwAGDwEAAQIDAAECAQQDAAEEBw8CAAQPAwAEDwIABg8BAAECAwABAgEEAQ8CAAEEBg8BBA8AAQIBDwEAAw8BAAECAgABDwECAQQDAAEEBQ8BAAEEAg8LAAIPAQICAAMPAQABAgMAAQIBBAMAAQQBDwcAAQgCDwMAAQ8DAAIPCQABAgMAAQIBBAMAAQQGAAEEAQ8BAAIICgABDwECAgAEDwECAwABAgEEAQ8CAAEEBgABBAMPCQADDwECAgAEDwECAgABDwECAQQDAAEEAQAEDwEAAQQEDwcABA8BAgYAAQIDAAECAQQDAAEEAQAEDwEAAQQBAAIPCQADDwECAgAEDwECAwABAgEEAwABBAYAAQQPAAECAgAEDwECAwABAgEEAQ8CAAEEBgABBA8AAQIGAAECAgABDwECAQQDAAEEAg8EAAEEDwABAgQAAg8BAgMAAQIBBAUAAQgCDwIAAQQPAAECAgACDwYAAQIBBAMAAQQBDwEAAggCAAEEAgABDwkAAQ8CAAECBQABDwECAwABAgEEAwABBAMPAwABBA8AAQIDAAMPAQIDAAECAQQDAAEEBA8CAAEEDwABAgIABA8BAgMAAQIBBAEPAgABBAYAAQQPAAECBgABAgIAAQ8BAgEEAwABBAEAAg8DAAEEDwABAgIAAw8BAAECAwABAgEEAwABBAEAAg8DAAEEDwABAgIAAw8BAAECAwABAgEEAwABBAMAAg8BAAEEDwABAgIAAw8BAAECAwABAgEEAQ8CAAEEAwACDwEAAQQCAAEPCQABDwIAAQICAAMPAQABAgIAAQ8BAgEEAwABBAYAAQQPAAECBgABAgMAAQIBBAMAAQQGAAEEAg8LAAIPAQIGAAECAwABAgEEAwABBAgAAQgCDwcAAg8EAAIPAwABAgMAAQIBBAMAAQQBAAQPAQABBAEPAQACCAoAAQ8BAgEABA8BAAECAwABAgEEAQ8CAAEEAQAEDwEAAQQDDwkAAw8BAgYAAQICAAEPAQIBBAMAAQQGAAEEBA8HAAQPAQIGAAECAwABAgEEAwABBAYAAQQBDw0AAQ8BAgUAAQ8BAgMAAQIBABAIAQwDAAEKEAgSAAEEAwABAiIAAQQDAAECEQA=","v":"KQACAR8AAgEEAAIBHwACAQQAAwEIAA0BCAADAQMABAEHAA8BBgAFAQIABAEHAAIBBAADAQQAAgEGAAUBAwADAQYAEQEBAAEBAwAEAQMABAEFAAIBAgALAQIAAwEDAAUBAgAEAQEACAECAAMBAQADAQIADQECAAsBAQANAQEAAwEEAAQBAwAKAQMACQEDAAMBBAADAQMABQEEAAIBBAAHAQQACwECAAUBBAADAQIACQEDAAMBBAAEAQIAHQEEAAQBAwAjAQMABAECABkBAgAEAQIABgECABUBAgAGAQIABAEBAAgBAQAJAQEACAEBAAQBAgAEAQMAFwEDAAQBAgAEAQQAFQEEAAQBAwAjAQMABQECABYBAwAFAQIABQECABYBAwAFAQIABwECABQBAwAFAQMABgECAAQBAQAJAQEABQEDAAQBAwAlAQIACwECAAsBAgALAQIADQECAAcBAgAEAQIABwECAAUBBAACAQEADQEBAAIBBAAFAQMABAEEAAIBAwAJAQMACgEDAAsBBAAHAQQACwECAAsBAQANAQEABgEBAAQBEwADASQAAwEkAAMBEgA=","fire":[],"ports":[[57,19,34,15,7],[168,3,2,8,48],[167,19,3,17,38],[173,7,7,12,15],[174,31,7,12,18],[202,36,2,18,21]],"doorInfo":[{"cells":[[18,34,15,7,2],[19,34,15,7,2],[20,34,15,7,2]],"branch":""},{"cells":[[2,2,7,48,0],[3,2,8,48,0]],"branch":""},{"cells":[[19,3,17,38,0]],"branch":""},{"cells":[[7,7,12,15,0]],"branch":""},{"cells":[[31,7,12,18,0]],"branch":""},{"cells":[[35,2,18,21,0],[36,2,18,21,0]],"branch":"","activates":"castle"}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[366,15],[374,15],[405,15],[413,15],[711,15],[731,15],[1107,15],[1115,15],[1146,15],[1154,15]],"KQACAR8AAgEEAAIBHwACAQQAAwEIAA0BCAADAQMABAEHAA8BBgAFAQIABAEHAAIBBAADAQQAAgEGAAUBAwADAQYAEQEBAAEBAwAEAQMABAEFAAIBAgALAQIAAwEDAAUBAgAEAQEACAECAAMBAQADAQIADQECAAsBAQACAQEABwEBAAIBAQADAQQABAEDAAoBBAAHAQQAAwEEAAMBAwAFAQQAAgEEAAcBBAALAQIABQEEAAMBAgAJAQMAAwEEAAQBAgAdAQQABAEDACMBAwAEAQIAGQECAAQBAgAGAQIAFQECAAYBAgAEAQEACAEBAAkBAQAIAQEABAECAAQBAwABAQEAEwEBAAEBAwAEAQIABAEEABUBBAAEAQMAIwEDAAUBAgAWAQMABQECAAUBAgAWAQMABQECAAcBAgAUAQMABQEDAAYBAgAEAQEACQEBAAUBAwAEAQMAJQECAAsBAgALAQIACwECAA0BAgAHAQIABAECAAcBAgAFAQQAAgEBAAIBAQAHAQEAAgEBAAIBBAAFAQMABAEEAAIBBAAHAQQACgEDAAsBBAAHAQQACwECAAsBAQANAQEABgEBAAQBEwADASQAAwEkAAMBEgA="],"1":[[[515,15],[838,15]],"KQACAR8AAgEEAAIBHwACAQQAAwEIAA0BCAADAQMABAEHAA8BBgAFAQIABAEHAAIBBAADAQQAAgEGAAUBAwADAQYAEQEBAAEBAwAEAQMABAEFAAIBAgALAQIAAwEDAAUBAgAEAQEACAECAAMBAQADAQIADQECAAsBAQANAQEAAwEEAAQBAwAKAQMACQEDAAMBBAADAQMABQEEAAIBBAAHAQQACwECAAUBBAADAQIACQEDAAMBBAAEAQIABwEBABUBBAAEAQMAIwEDAAQBAgAZAQIABAECAAYBAgAVAQIABgECAAQBAQAIAQEACQEBAAgBAQAEAQIABAEDABcBAwAEAQIABAEEABUBBAAEAQMAIwEDAAUBAgALAQEACgEDAAUBAgAFAQIAFgEDAAUBAgAHAQIAFAEDAAUBAwAGAQIABAEBAAkBAQAFAQMABAEDACUBAgALAQIACwECAAsBAgANAQIABwECAAQBAgAHAQIABQEEAAIBAQANAQEAAgEEAAUBAwAEAQQAAgEDAAkBAwAKAQMACwEEAAcBBAALAQIACwEBAA0BAQAGAQEABAETAAMBJAADASQAAwESAA=="]},"chess":[[15,9],[15,10],[23,28],[23,29],[15,28],[15,29],[23,9],[23,10],[9,18],[29,18]],"controls":[[35,2,"castle"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[120,121],[135,136],[151,153],[251,252],[319,325],[337,343],[364,376],[516,517],[628,630],[656,658],[669,672],[692,695],[836,838],[121,628],[135,252],[151,658],[251,836],[322,517],[325,364],[337,376],[341,692],[516,672],[630,669],[656,695],[838,1306]],"seams":[],"caps":[[81,120],[113,152],[114,153],[280,319],[304,343],[1345,1306]],"jumps":[],"fires":[],"sites":[[113,152]],"destinations":[[0,1345,1306],[1,81,120],[2,136,136],[3,280,319],[4,304,343],[5,114,153]],"arrivals":[[120,120],[136,136],[152,152],[319,319],[343,343],[1306,1306]],"gates":[366,374]},{"lines":[[120,121],[135,136],[151,153],[251,252],[319,325],[337,343],[364,376],[516,517],[628,630],[656,658],[669,672],[692,695],[836,837],[876,877],[121,628],[135,252],[151,658],[251,836],[322,517],[325,364],[337,376],[341,692],[516,672],[630,669],[656,695],[837,876],[877,1306]],"seams":[],"caps":[[81,120],[113,152],[114,153],[280,319],[304,343],[1345,1306]],"jumps":[],"fires":[],"sites":[[113,152]],"destinations":[[0,1345,1306],[1,81,120],[2,136,136],[3,280,319],[4,304,343],[5,114,153]],"arrivals":[[120,120],[136,136],[152,152],[319,319],[343,343],[1306,1306]],"gates":[]}]}},
"166": {"n":"查尔斯酒场","w":25,"h":20,"g":"NQ8BCg8IAQwIDwEGDw8BBggPAQYPDwEGCA8BBgEPAgACDwMAAg8BAAQPAQYIDwEGAwACDwMAAg8FAAEGCA8BBg8AAQYIDwEGDwABBggPAQYBAAEPAQABDwUAAg8EAAEGCA8BBgcPAgACDwIAAg8BBggPAQYBDwEABQ8CAAIPAgACDwEGCA8BBgEPAgADDwMAAg8EAAEGCA8BBgUAAQ8EAAEPBAABBggPAQYGDwQAAw8CAAEGCA8BBgoAAw8BAAEPAQYIDwEGCgABDwQAAQYIDwEGCgABDwEAAQ8BAAEPAQYIDwECBggBDAIAAQoFCAEEDw8BBgIAAQYLDw==","v":"ggACAQIAAwECAAEBDgADAQIAAwECAAUBCgAPAQoADwEKAAEBAQABAQEABQECAAQBEQACAQIAAgETAAIBAgACARIAAwECAAQBEAAEAQEABAEQAAQBAwACAQoACgEDAAEBCwAKAQEABAEKAAoBAQABAQEAAQESAAIBFwACAQwA","fire":[],"ports":[[5,12,19,10,39]],"doorInfo":[{"cells":[[11,19,10,39,0],[12,19,10,39,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[131,15],[136,15],[139,15],[415,15]],"ggABAQMAAgESAAMBAgADAQIABQEKAA8BCgAPAQoAAQEBAAEBAQAFAQIABAERAAIBAgACARMAAgECAAIBEgADAQIABAEQAAQBAQAEARAABAEDAAIBCgAKAQMAAQELAAoBAgADAQoACgEDAAEBEgACARcAAgEMAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[461,462]],"seams":[],"caps":[[487,462]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,487,462]],"arrivals":[[461,461]],"gates":[]}]}},
"167": {"n":"剧场","w":35,"h":40,"g":"AgABBB0PAQIEAAEEHQ8BAgQAAQQdDwECBAABBB0PAQIEAAEEAg8CABkPAQIEAAEEAg8CABkPAQIEAAEEAQ8bAAEPAQIEAAEEAQ8bAAEPAQIEAAEEAQ8bAAEPAQIEAAEEAQ8bAAEPAQIEAAEEAQ8bAAEPAQIEAAEEHQ8BAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8DAAEPAQABDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgUADAgBDAMAAQoMCBIAAQQDAAECHgABBAMAAQIPAA==","v":"kQACASEAAgEgABsBCAAbAQgAGwEIABsBCAAbASoAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBwABAQEAAQEBAAEBAQABAQEAAQEBAAEBAQADAQEAAQEBAAEBAQABAQEAAQEBAAEBAQABAQcAHQEGAB0BBgAdAQYAHQETAAMBIAADASAAAwEQAA==","fire":[],"ports":[[168,6,5,19,11],[165,17,39,19,3]],"doorInfo":[{"cells":[[5,5,18,11,0],[6,5,19,11,0]],"branch":""},{"cells":[[16,39,19,3,0],[17,39,19,3,0],[18,39,19,3,0]],"branch":""}],"falls":[],"tone":[-84,-84,-84,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[181,216],[1382,1347]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,181,216],[1,1382,1347]],"arrivals":[[216,216],[1347,1347]],"gates":[]}]}},
"168": {"n":"女王城堡 · 妖精之牢方向","w":50,"h":50,"g":"/gABBBcPAgAIDwIABQ8BAggAAQQXDwEJAQAIDwEJAQAFDwECCAABBBcPAgAIDwIABQ8BAggAAQQWAAEPAgABDwwAAg8BAggAAQQCAAEPIwACDwECCAABBCcAAQ8BAggAAQQGAAEKBQgBDAIAAQoYCAkAAQQGAAECBQABBAIAAQIhAAEEBgABAgYAAggiAAEEAQ8FAAECKgABBAQAAg8BAioAAQQGAAECKgABBAYAAQIqAAEEBgABAioAAQQGAAECKgABBAEPBAABDwECKgABBAYAAQIqAAEEBgABAioAAQQGAAECKgABBAYAAQIqAAEEAQABDwQAAQIqAAEEAQABDwMAAQ8BAioAAQQGAAECKgABBAYAAQIqAAEEBgABAioAAQQGAAECKgABBAEPBAABDwECKgABBAYAAQIqAAEEBgABAioAAQQGAAECKgABBAYAAQIqAAEEBgABAioAAQQCDwMAAQ8BAioAAQQGAAECKgABBAYAAQIqAAEEBgABAioAAQQGAAECKgABBAEPBAABDwECKgABBAYAAQIqAAEEBgABAisAAQgBDAIAAQoBCC0AAQQCAAECLgABBAIAAQIuAAEEAgABAi4AAQQCAAECKAA=","v":"/wEXAAIBCAACAQUACgEXAAIBCAACAQUACgEXAAIBCAACAQUAIAEBAAIBAQAMAQIADAEBACMBAgAxAQEAoAEBADUBAgD0AQEABAEBAPUBAQAxAQEAAwEBAPQBAQAEAQEA/wEnAQIAAwEBAPQBAQAEAQEA/wGGAQ==","fire":[],"ports":[[170,39,7,20,28],[167,19,12,6,6],[165,8,49,3,3],[169,29,7,10,18]],"doorInfo":[{"cells":[[38,7,20,28,0],[39,7,20,28,0]],"branch":"","condition":"先与赤之房间的普利凯特交谈"},{"cells":[[18,12,6,6,0],[19,12,6,6,0]],"branch":""},{"cells":[[7,49,3,3,0],[8,49,3,3,0]],"branch":""},{"cells":[[28,7,10,18,0],[29,7,10,18,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[431,439],[469,481],[508,519],[568,569],[2407,2408],[429,479],[431,481],[469,569],[508,2408]],"seams":[],"caps":[[379,429],[389,439],[619,569],[2458,2408]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,389,439],[1,619,569],[2,2458,2408],[3,379,429]],"arrivals":[[429,429],[438,438],[568,568],[569,569],[2407,2407],[2408,2408]],"gates":[]}]}},
"169": {"n":"赤之房间","w":21,"h":20,"g":"rAABCgsIAQwIAAEGBw8BCgIIAQwBBggAAQYHDwECAgABBAEGCAABBgIPBAACDwIAAQ8BBggAAQYCDwUABA8BBggAAQYCDwkAAQYIAAEGAg8CAAMPAwABDwEGCAABBgIPAgADDwMAAQ8BBggAAQYCDwgAAQ8BBggAAQYCDwgAAQ8BBggAAQIECAEMAQABCgQIAQQNAAEGAQABBgkA","v":"7gAEAREABQEQAAkBDAACAQMAAwENAAIBAwADAQ0ACAENAAgBEAABARQAAQEKAA==","fire":[],"ports":[[168,10,19,29,8],[57,8,10,4,79]],"doorInfo":[{"cells":[[10,19,29,8,0]],"branch":""},{"cells":[[8,10,4,79,2]],"branch":"","activates":"redMirror"}],"falls":[],"tone":[-34,-34,-34,0],"controls":[[8,10,"redMirror"]],"guideSites":[[10,13,"普利凯特","169/8","从城门进入，走城内左上去舞台里侧，再从深处进入赤之房间。左上镜子可开回街区的捷径。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[281,283],[344,346],[239,344],[346,388]],"seams":[],"caps":[[218,239],[409,388]],"jumps":[],"fires":[],"sites":[[218,239],[283,283]],"destinations":[[0,409,388],[1,218,239]],"arrivals":[[239,239],[388,388]],"gates":[283]}]}},
"170": {"n":"女王城堡 · 牢门前","w":41,"h":30,"g":"Dw8BAgkAAQQeDwEGCQ8BBh4PAQYDDwMAAw8BBh4PAQYDDwMAAw8BBh4PAQYBDwEAAQ8DAAEPAQABDwEGHg8BBgEPAQAFDwEAAQ8BBh4PAQYBDwEABQ8BAAEPAQYSDwEKCwgBBAkPAQILCAEMBg8BBiEPAQYGDwEGIQ8BBgYPAQYhDwEGBg8BBgwACQ8MAAEGBg8BBgEPAgABCgUIAQwCAAkPAgABCgUIAQwDAAEGBg8BBgEPAgABBgUPAQYCAAkPAgABBgUPAQYBDwEAAQ8BBgYPAQYCAAEPAQYFDwEGAQ8BAAkPAQABDwEGBQ8BBgECAQABBAEGBg8BBgEPAgABBgUPAQYEAAEPAQABDwYAAQYFDwEGAQIBAAEEAQYGDwEGAQ8BAAEPAQYFDwEGDQABBgUPAQYBAgEAAQQBBgYPAQYDDwEGBQ8BBgIPCQACDwEGBQ8BBgECAQABBAEGBg8BAgMIAQQFDwEGAg8BAAEPBQABDwEAAg8BBgUPAQIDCAEEEA8BBgIPCQACDwEGGg8BBgIPCQACDwEGGg8BBgIPAQABDwUAAQ8BAAIPAQYaDwEGAg8JAAIPAQYaDwEGAg8JAAIPAQYaDwECBAgBDAMAAQoECAEEHw8BBgEPAQABDwEGJA8BBgMAAQYkDwEGAwABBiQPAQYDAAEGJA8BBgMAAQYSDw==","v":"/wDIAAwBCQAMAQkAAgEHAAIBCQACAQcAAwEJAAIBBwACAQkAAgEIAAEBCQACAQkAAQEJAAEBCAADAQkAAgEHAAQBAQABAQEABgEHAAMBCQABAQgADQEHAAMBFAAJAQkAAwEUAAEBAQAFAQEAAQEgAAkBIAAJASAAAQEBAAUBAQABASAACQEgAAkBIwADAScAAQEnAAMBJgADASYAAwEmAAMBEwA=","fire":[],"ports":[[168,20,29,38,8],[60,35,17,19,1]],"doorInfo":[{"cells":[[19,29,38,8,0],[20,29,38,8,0],[21,29,38,8,0]],"branch":""},{"cells":[[34,17,19,1,0],[35,17,19,1,0],[36,17,19,1,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[476,486],[638,640],[678,679],[717,719],[476,640],[486,691],[638,679],[678,719],[717,1168]],"seams":[],"caps":[[732,691],[1209,1168]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1209,1168],[1,732,691]],"arrivals":[[691,691],[1168,1168]],"gates":[568,1045]}]},"gateNotes":[[35,13,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"],[20,25,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"171": {"n":"世界的梦","w":37,"h":28,"g":"/wD/AOYA/w8pDw==","v":"/wH/AeYB/wApAA==","fire":[],"ports":[[172,16,8,12,14]],"doorInfo":[{"cells":[[16,8,12,14,2]],"branch":""}],"falls":[],"inlets":[{"points":[[16,16]],"sources":[[48,14,0]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[349,608]],"seams":[],"caps":[[312,349]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,312,349]],"arrivals":[[608,608]],"gates":[]}]}},
"172": {"n":"儿童房间","w":25,"h":20,"g":"NQABBAEKDwgBDAECBgABBAEGDw8BBgECBgABBAEGBw8BAAcPAQYBAgYAAQQBBgcPAQAHDwEGAQIGAAEEAQYEDwgAAw8BBgECBgABBAEGAQ8OAAEGAQIGAAEEAQYBDwEAAQ8MAAEGAQIGAAEEAQYPAAEGAQIGAAEEAQYBAAEPCQADDwEAAQYBAgYAAQQBBgYPBQADDwEAAQYBAgYAAQQBBgUAAQ8JAAEGAQIGAAEEAQYDAAEPAQABDwkAAQYBAgYAAQQBBgIAAQ8CAAEPCQABBgECBgABBAEGBQABDwkAAQYBAgYAAQQBBgUAAQ8JAAEGAQIGAAEEAQIPCAEEAQIHABEIHQA=","v":"cAABARgAAQEVAAgBDgAOAQsAAQEBAAwBCgAPAQoAAQEBAAkBAwABARAABQEDAAEBEAAJARAACQEQAAkBEAAJARAACQFQAA==","fire":[],"ports":[[175,12,5,10,23]],"doorInfo":[{"cells":[[12,5,10,23,8]],"branch":""}],"falls":[],"senTerrain":{"0":0,"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"0":[[[119,0],[239,15],[318,15],[359,15],[364,15],[365,15],[366,15],[367,15],[368,15],[390,15],[394,15],[419,15]],"cAABARgAAQEVAAgBDgAOAQsAAQEBAAwBCgAJAQEABQEKAAEBAQAJAQMAAQEQAAUBAwABARAABwEBAAEBEAAJARAAAwEFAAEBEAAEAQEAAwERAAgBUQA="],"1":[[[315,15],[344,15],[391,15]],"cAABARgAAQEVAAgBDgAOAQsAAQEBAAwBCgAPAQoAAQEBAAkBAwABARAABQEDAAEBEAAEAQEABAEQAAgBEQAJARAABQEBAAMBEAAJAVAA"]},"inlets":[{"points":[[12,14]],"sources":[[171,16,8]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[137,112]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,137,112]],"arrivals":[[362,362]],"gates":[]}]}},
"173": {"n":"玩偶丢弃处","w":26,"h":22,"g":"iQAFDwEABQ8OAAMPAgAEDwIABQ8JAAIPCQACDwMAAQ8JAAEPCgACDwMAAQ8HAAMPAwACDwoAAQ8HAAIPBAACDwoAAQ8IAAEPEAABDwgAAQ8QAAEPCAAIDwEACQ8PAAEPAQABDxcAAQ8BAAEPFwABDwEAAQ+OAA==","v":"iQEFAAEBBQAOAQMAAgEEAAIBBQAJAQIACQECAAMBAQAJAQEACgECAAMBAQAHAQMAAwECAAoBAQAHAQIABAECAAoBAQAIAQEAEAEBAAgBAQAQAQEACAEIAAEBCQAPAQEAAQEBABcBAQABAQEAFwEBAAEBAQCOAQ==","fire":[],"ports":[[165,12,16,7,8]],"doorInfo":[{"cells":[[12,16,7,8,2]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[428,402]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,428,402]],"arrivals":[[402,402]],"gates":[]}]}},
"174": {"n":"马戏团小屋","w":25,"h":22,"g":"agAODwkAAg8OAAIPBwABDxAAAQ8HAAMPAgAHDwIABA8HAAEPEAABDwcAAQ8QAAEPBwABDxAAAQ8HAAEPEAABDwcAAQ8QAAEPBwABDxAAAQ8HAAEPEAABDwcAAQ8QAAEPBwAIDwEACQ8OAAEPAQABDxYAAQ8BAAEPFgABDwEAAQ89AA==","v":"agEOAAkBAgAOAQIABwEBABABAQAHAQMAAgEHAAIBBAAHAQEAEAEBAAcBAQAQAQEABwEBABABAQAHAQEAEAEBAAcBAQAQAQEABwEBABABAQAHAQEAEAEBAAcBAQAQAQEABwEIAAEBCQAOAQEAAQEBABYBAQABAQEAFgEBAAEBAQA9AQ==","fire":[],"ports":[[165,12,19,31,8]],"doorInfo":[{"cells":[[12,19,31,8,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[287,15]],"agEOAAkBAgAOAQIABwEBABABAQAHAQMAAgEHAAIBBAAHAQEAEAEBAAcBAQAQAQEABwEBABABAQAHAQEABwEBAAgBAQAHAQEAEAEBAAcBAQAQAQEABwEBABABAQAHAQEAEAEBAAcBCAABAQkADgEBAAEBAQAWAQEAAQEBABYBAQABAQEAPQE="]},"guideSites":[[12,11,"爱丽丝的回忆","174/6","从街区向北进城，选右边的马戏团小屋。"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[287,462]],"seams":[],"caps":[[487,462]],"jumps":[],"fires":[],"sites":[[287,287]],"destinations":[[0,487,462]],"arrivals":[[462,462]],"gates":[287]},{"lines":[[287,462]],"seams":[],"caps":[[487,462]],"jumps":[],"fires":[],"sites":[[287,287]],"destinations":[[0,487,462]],"arrivals":[[462,462]],"gates":[]}]}},
"175": {"n":"世界的梦 · 最深处","w":23,"h":25,"g":"Cg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BABYPAQAWDwEAFg8BAAwP","v":"CgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABAQwA","fire":[],"ports":[[121,10,7,14,13]],"doorInfo":[{"cells":[[10,7,14,13,2]],"branch":""}],"falls":[],"inlets":[{"points":[[10,23]],"sources":[[172,12,5]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[194,539]],"seams":[],"caps":[[171,194]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,171,194]],"arrivals":[[539,539]],"gates":[]}]}},
"176": {"n":"人偶走廊深处","w":25,"h":55,"g":"VQ8BCgMIAQwUDwEGAw8BBhQPAQYDDwEGFA8BBgMPAQYUDwEGAw8BBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAwABBhQPAQYDAAEGFA8BBgMAAQYUDwEGAQABDwEAAQYUDwEGAwABBhQPAQIDCAEEoA8=","v":"0wADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAEBAQABARYAAwG6AA==","fire":[],"ports":[[50,12,26,12,26]],"doorInfo":[{"cells":[[11,26,12,26,0],[12,26,12,26,0],[13,26,12,26,0]],"branch":"","label":"中段 → 死路走廊南段","hint":"先到北端拾取发光处的武器，再回到走廊中段。","mechanism":"dollLoot"}],"falls":[],"tone":[-34,-34,-34,0],"rooms":[{"key":"deadEnd","name":"二楼支路 · 人偶走廊深处","rects":[[0,0,25,55]]}],"controls":[[12,8,"dollLoot"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[212,637]],"seams":[],"caps":[[662,637]],"jumps":[],"fires":[],"sites":[[212,212]],"destinations":[[0,662,637]],"arrivals":[[662,637]],"gates":[]}]}},
"177": {"n":"库因兰德 · 街区侧室","w":25,"h":80,"g":"CgABBAMPAQIUAAEEAw8BAhQAAQQDAAECFAABBAMAAQIUAAEEAwABAhUAAQwBAAEKFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAhYAAQQBAAECFgABBAEAAQIWAAEEAQABAgsA","v":"PQADARYAAwEWAAMBFwABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBGAABARgAAQEYAAEBDAA=","fire":[],"ports":[[57,12,79,14,35]],"doorInfo":[{"cells":[[12,79,14,35,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[1987,1962]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1987,1962]],"arrivals":[[1962,1962]],"gates":[]}]}},
"178": {"n":"少女的噩梦 · 篝火","w":44,"h":50,"g":"Ow8BAAEPAQACDwEAAQ8BAAIPAQABDwEAHA8BAAEPAQACDwEAAg8BAAEPAQADDwEAAQ8BAAEPAQABDwEAGw8BAAEPAQADDwEAAQ8BAAEPAQABDwEAAQ8BAAEPAQAYDwEAAQ8BAAIPAQABDwEAAg8BAAEPAQACDwEAAQ8BABkPAQABDwEABQ8BAAEPAQADDwEAAQ8BAAEPAQABDwEAGg8BAAEPAQAEDwEAAQ8BAAMPAQABDwEAGQ8BAAEPAQAEDwEAAQ8BAAIPAQABDwEAAg8BAAEPAQAYDwEAAQ8BAAEPAQABDwEABA8BAAEPAQADDwEAAQ8BABwPAQABDwEABg8BAAEPAQACDwEAAQ8BABgPAQABDwEAAQ8BAAEPAQAEDwEAAQ8BAAIPAQABDwEAIA8DACAPFgAYDxIAGA8WABgPAwAMDwMAGg8DAAwPAwAYDxUAFw8NAAIPBwAVDwEABg8CAAIPBgAGDwEAGw8KAAYPAQAbDwoAIg8BAAIPAgAEDwEAHw8TABYPFgAVDwEABg8IAAgPAQAbDwoABg8BAB0PCAAiDwYAAg8CAB0PBwACDwwAGQ8DAAIPBgACDwQAAQ8BABUPAQAGDwoABg8BABsPBgACDwIABg8BABsPAQACDwcAIg8KABwPDAABDwEAAg8FABgPCwABDwkAFg8BAAEPBAACDwIAAw8IABYPAQAWDwEA/w/vDw==","v":"/wD5AAMBIAAWARgAEgEYABYBGAADAQwAAwEaAAMBDAADARgAFQEXAA0BAgAHARwAAgECAAYBIgAKASIACgEiAAEBAgACAQQAAQEfABMBFgAWARwACAEkAAoBJAAIASIABgECAAIBHQAHAQIADAEZAAMBAgAGAQIABAEBAAEBHAAKASIABgECAAIBIgABAQIABwEiAAoBHAAMAQEAAQECAAUBGAALAQEACQEYAAQBAgACAQMACAH/AP8AHgA=","fire":[[21,25]],"ports":[[49,22,36,22,3],[273,21,11,24,34]],"doorInfo":[{"cells":[[22,36,22,3,2]],"branch":""},{"cells":[[20,11,24,34,8],[21,11,24,34,8],[22,11,24,34,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[543,549],[763,769],[1077,1078],[543,763],[769,1077],[1078,1562]],"seams":[],"caps":[[505,549],[1121,1077],[1606,1562]],"jumps":[],"fires":[[1121,1077]],"sites":[],"destinations":[[0,1606,1562],[1,505,549]],"arrivals":[[549,549],[1562,1562]],"gates":[]}]}},
"179": {"n":"请爱着我","w":26,"h":22,"g":"WQACDwIAAg8aAAIPAgACDwoAAg8VAAIPAwACDwgAAg8aAAIPCQACDxEAAQ8CAAIPDgACDw4AAg8LAAIPCQACDxUAAg8nAAIPGgACDwEAAg8dAAIPBAACDwYAAg8mAAIPDQACDwIAAg8HAAIPCAACDxEAAg8pAA==","v":"WQECAAIBAgAaAQIAAgECAAoBAgAVAQIAAwECAAgBAgAaAQIACQECABEBAQACAQIADgECAA4BAgALAQIACQECABUBAgAnAQIAGgECAAEBAgAdAQIABAECAAYBAgAmAQIADQECAAIBAgAHAQIACAECABEBAgApAQ==","fire":[],"ports":[],"doorInfo":[],"falls":[],"inlets":[{"points":[[13,9]],"sources":[[193,15,12]]},{"points":[[13,20]],"sources":[[194,13,6]]}],"guideSites":[[13,7,"终战事件","179/3","小红帽分支从北口到河堤，调查爱丽丝后由剧情送入终战。另一分支的北口落点不同。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[195,533]],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[[195,195]],"destinations":[],"arrivals":[[247,247],[533,533]],"gates":[195]}]}},
"180": {"n":"川边的河堤 · 地下室入口","w":30,"h":70,"g":"FAAGDxgABw8YAAYPGAAHDxAAAw8FAAcPDQAGDwUABw8KAAIPAQABDwMABQ8CAAYPCQABDwEAAg8IAAEPAwAFDwcAAQ8BAAIPCwABDwMABA8HAAIPDAADDwMAAw8HAAEPDgACDwUAAQ8EAAEPAQACDwYAAw8GAAIPCAAEDwcAAw8HAAIPBwADDxMAAg8GAAIPFAABDwEAAQ8FAAIPFgABDwYAAg8UAAEPCAABDxQAAQ8HAAMPEgADDwYABA8SAAEPAgABDwYAAg8QAAEPAQABDwIAAw8DAAMPEAACDwMABA8CAAQPDgACDwMAAg8BAAMPAgABDwEAAg8MAAIPBAACDwIAAw8BAAIPAQACDwoAAw8DAAIPBAADDwMAAg8KAAMPAgADDwUABA8BAAYPAQAFDwEAAQ8CAAMPCQACDwQAAQ8DAAEPAgACDwEAAw8EAA4PAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DAA0P","v":"wgADARoACAEUAAsBEQAMAREADgEQAAYBAwAGAQ4ABwEDAAcBDAATAQoAFAEBAAEBCAAWAQkAFAEKABQBCwASAQ0AEgEMABABAQABAQwAEAEPAA4BEQAMARMACgEUAAoBGAABARwAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwENAA==","fire":[],"ports":[[108,15,69,41,1],[261,15,14,28,19]],"doorInfo":[{"cells":[[14,69,41,1,2],[15,69,41,1,2],[16,69,41,1,2]],"branch":""},{"cells":[[15,14,28,19,2]],"branch":"","condition":"贾巴沃克仍在河堤时，与她交谈触发监禁事件"}],"falls":[],"portRules":{"261/15/14":["clear","河堤的剧情入口"]},"senTerrain":{"0":0},"terrainVariants":{"0":[[[87,15]],"wgADARoACAEUAAsBEQAMAREADgEQAAYBAwAGAQ4ABwEDAAcBDAATAQoAFAEBAAEBCAAWAQkAFAEKABQBCwASAQ0AEgEMABABAQABAQwAEAEPAA4BEQAMARMACgEUAAoBGAABARwAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwEbAAMBGwADARsAAwENAA=="]},"inlets":[{"points":[[15,17]],"sources":[[109,15,25]]}],"guideSites":[[16,27,"巴纳伊的召唤书","180/3","在尸龙所在的河堤，先读召唤书再发起战斗。"]],"walkways":{"bands":{"0":0,"1":0,"31":1,"71":1,"100":1},"variants":[{"lines":[[825,826],[525,2055]],"seams":[],"caps":[[2085,2055]],"jumps":[],"fires":[],"sites":[[826,826]],"destinations":[[0,2085,2055]],"arrivals":[[525,525],[2055,2055]],"gates":[795]},{"lines":[[404,405],[464,465],[825,826],[404,464],[465,2055]],"seams":[],"caps":[[435,405],[2085,2055]],"jumps":[],"fires":[],"sites":[[826,826]],"destinations":[[0,2085,2055],[1,435,405]],"arrivals":[[525,525],[2055,2055]],"gates":[795]}]},"gateNotes":[[15,26,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"181": {"n":"童话库","w":25,"h":25,"g":"AQ8BBhUPAQYCDwEGFQ8BBgIPAQYVDwEGAg8BBhUPAQYCDwEGAQ8IAAIPBwACDwEAAQYCDwEGFQABBgIPAQYVAAEGAg8BBgQPAgAEDwIABA8CAAMPAQYCDwEGFQABBgIPAQYVAAEGAg8BBhQAAQ8BBgIPAQYUAAEPAQYCDwEGAQ8BAAkPCQABDwEGAg8BBgEPAQABDwcAAQ8JAAEPAQYCDwEGAQ8BAAYPCwACDwEGAg8BAg0IAQwBAAEKBQgBBBAPAQYBAAEGEg8BCgMIAQQBAAECBwgLDwEGBA8BABMPAQYEDwEAEw8BBgIPCwALDwEGAg8LAAsPAQINCDIP","v":"ZwAIAQIABwECAAEBBAAVAQQAFQEIAAIBBAACAQQAAgEHABUBBAAVAQQAFAEFABQBBgABAQkACQEGAAEBAQAHAQEACQEGAAEBBgALARQAAQEYAAEBGAABARgAAQEYAAEBFgALAQ4ACwFLAA==","fire":[],"ports":[[152,24,21,1,14]],"doorInfo":[{"cells":[[24,20,1,14,0],[24,21,1,14,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[523,548]],"seams":[],"caps":[[549,548]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,549,548]],"arrivals":[[523,523]],"gates":[]}]}},
"182": {"n":"熏烟之森 · 林中岔路","w":30,"h":25,"g":"/w8CAAEPAQAGDwEAEw8CAAEPAQAGDwEAEg8FAAYPBQD/D6UP","v":"/wACAQEAAQEGAAEBEwACAQEAAQEGAAEBEgAFAQYABQH/AKUA","fire":[],"ports":[[126,14,10,37,4],[126,29,10,46,4],[311,16,8,14,23]],"doorInfo":[{"cells":[[14,10,37,4,4]],"branch":""},{"cells":[[29,10,46,4,6]],"branch":""},{"cells":[[15,8,14,23,8],[16,8,14,23,8]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[285,286],[285,315]],"seams":[],"caps":[[256,286],[314,315],[329,328]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,314,315],[1,329,328],[2,256,286]],"arrivals":[[285,285],[315,315],[328,328]],"gates":[]}]}},
"183": {"n":"处刑场 · 拉杆事件","w":20,"h":20,"g":"Cg8BAgkACg8BAhMAAQITAAECEwABAgkABggBDAMAAQIPAAEEAwABAg8AAQQDAAEPAQIOAAEEAwABDwECDgABBAQAAQIOAAEEAwABCg8AAQQDAAECDwABBAMAAQIPAAEEAwABAg8AAQQDAAECDwABBAMAAQIPAAEEAwABAg8AAQQDAAECDwABBAMAAQYJDwYAAQQDAAEGCQ8=","v":"KAAKAQoACgEKAAoBEQADAREAAwERAAMBEQADAREABAEQAAMBEQADAREAAwERAAMBEQADAREAAwERAAMBEQADAREAAwERAAMBCgA=","fire":[],"ports":[],"doorInfo":[],"falls":[],"inlets":[{"points":[[9,9]],"sources":[[147,54,40]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[[189,189]],"gates":[]}]}},
"184": {"n":"深井","w":24,"h":40,"g":"CQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGEQ8BBgIPAQACDwEGDw8BCgEIAQABDAEPAQABDwEKAQABCAEMDQ8BBgMPAwADDwEGDA8BCgEEAw8DAAMPAQIBDAsPAQYCDwIAAQ8DAAMPAQYLDwEGAg8BAAEPBQACDwEGCw8BBgEPAQABDwUAAQ8CAAEGCw8BBgIPBwACDwEGCw8BBgEAAQ8DAAEPAgABDwEAAQ8BBgsPAQYBDwkAAQ8BBgsPAQYBDwEAAQ8EAAEPAQACDwEGCw8BBgIPBAABDwEAAQ8BAAEPAQYLDwECCwgBBN0P","v":"DAABARcAAQEXAAEBFwABARcAAQEXAAEBFwABARcAAQEXAAEBFwABARcAAQEXAAEBFwABARcAAQEXAAEBFwABARcAAQEXAAEBFwABARcAAQEWAAMBFQADARYAAwEUAAUBEgAFARIABwERAAMBAQACAQEAAQEPAAkBDwABAQEABAEBAAEBEQAEAfsA","fire":[],"ports":[[33,12,6,35,93]],"doorInfo":[{"cells":[[12,6,35,93,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[156,180]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,156,180]],"arrivals":[[180,180]],"gates":[]}]}},
"193": {"n":"少女的噩梦 · 河堤","w":30,"h":24,"g":"Kw8GABYPCQAUDwsAEg8MABIPDAASDw0AEA8OABAPDwAODxEADA8TAAoPCQADDwkACA8KAAMPCgAHDxgABg8YAAYPGAAGDxgABw8WAAkPFAAEDwEABg8TAAQPAgAGDxEABQ8DAAcPDAAHDwUACQ8EAAoPCAAVDwQA","v":"KwAGARYACQEUAAsBEgAMARIADAESAA0BEAAOARAADwEOABEBDAATAQoACQEDAAkBCAAKAQMACgEHABgBBgAYAQYAGAEGABgBBwAWAQkAFAELABMBDAARAQ8ADAEVAAQBKwA=","fire":[],"ports":[[179,15,12,13,9]],"doorInfo":[{"cells":[[15,12,13,9,8]],"branch":""}],"falls":[],"inlets":[{"points":[[15,21]],"sources":[[194,13,6]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[405,645]],"seams":[],"caps":[[375,405]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,375,405]],"arrivals":[[645,645]],"gates":[]}]}},
"194": {"n":"少女的噩梦 · 岔路","w":30,"h":40,"g":"aA8CAFYPAwAaDwUAGQ8FABkPBQAZDwUAGQ8FABgPAQACDwEAAg8BABoPAQAdDwEAHQ8BABoPAQACDwEAAg8BABoPAQAdDwEAHQ8BABgPAgACDwMAAg8CABYPBQAWDwIAAQ8FAAEPAgATDwsAEw8LABIPAQABDwkAAQ8BABIPAQAEDwEABA8BABgPAQAdDwEAHQ8BABsPAQABDwEAAQ8BABsPAQAdDwEAHA8DABsPAgAcDwIAOQ8BAAMPAQBKDw==","v":"wAADARoABQEZAAUBGQAFARkABQEZAAUBGwABAR0AAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEcAAMBGgAFARYAAgEBAAUBAQACARMACwETAAsBFAAJARkAAQEdAAEBHQABAR0AAQEdAAEBHQABAR0AAQEcAAMBGwACARwAAgGIAA==","fire":[],"ports":[[273,13,35,15,8],[179,13,6,13,20],[193,13,6,15,21]],"doorInfo":[{"cells":[[13,35,15,8,2]],"branch":""},{"cells":[[12,6,13,20,0],[13,6,13,20,0],[14,6,13,20,0]],"branch":"另一分支，或最终战败后折返"},{"cells":[[12,6,15,21,0],[13,6,15,21,0],[14,6,15,21,0]],"branch":"选择小红帽后进入河堤"}],"falls":[],"guideSites":[[13,27,"小红帽与玛丽·安","194/8","从篝火向北经过守门事件。进入岔路后继续向前，选择「站在小红帽这里」走 G 线。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[223,1033]],"seams":[],"caps":[[193,223],[1063,1033]],"jumps":[],"fires":[],"sites":[[823,823]],"destinations":[[0,1063,1033],[1,193,223],[2,193,223]],"arrivals":[[1033,1033]],"gates":[]}]}},
"196": {"n":"为公主建造的家 · 入口","w":25,"h":20,"g":"Cg8BAAMPAQASDwEAAg8BACAPAQANDwEABg8EABAPAQADDwEAAQ8BAA8PAQAIDwEAAQ8BAAwPAQAJDwEADQ8BAAoPAQALDwQAAQ8BAAIPBAABDwEAAQ8BAAEPAQAHDxMABg8UAAYPEwAFDxIACA8CAAMPCgAKDwIAAQ8LAAwPDAAODwEAAQ8BAAEPBgATDwQAFw8BABgPAQAMDw==","v":"WgAEARYAAQEYAAEBGAABAQ0AAQEKAAEBCwAEAQEAAQECAAQBAQABAQEAAQEBAAEBBwATAQYAFAEGABMBBQASAQgAAgEDAAoBCgACAQEACwEMAAwBDgABAQEAAQEBAAYBEwAEARcAAQEYAAEBDAA=","fire":[],"ports":[[141,12,19,12,1],[197,16,2,11,48]],"doorInfo":[{"cells":[[12,19,12,1,2]],"branch":""},{"cells":[[16,2,11,48,0]],"branch":""}],"falls":[],"tone":[-110,-110,38,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[237,241],[91,241],[237,462]],"seams":[],"caps":[[66,91],[487,462]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,487,462],[1,66,91]],"arrivals":[[91,91],[462,462]],"gates":[]}]}},
"197": {"n":"为公主建造的家 · 内室","w":23,"h":50,"g":"TA8BCgcIAQwODwEGBw8BBg4PAQYHDwEGDg8BBgcPAQYODwEGAgADDwIAAQYODwEGAgADDwEAAQ8BBg4PAQYGAAEPAQYODwEGBgABDwEGDg8BBgcAAQYODwECAQgBDAMAAQoBCAEEEA8BBgMAAQYRDwEKAQABDAEAAQoBAAEMEA8BBgIPAQACDwEGEA8BBgIPAQACDwEGEA8BBgIPAQACDwEGEA8BBgUAAQYQDwEGBQABBhAPAQYFAAEGEA8BBgUAAQYQDwEGBQABBhAPAQYFAAEGEA8BBgUAAQYQDwEGBQABBhAPAQYFAAEGEA8BBgUAAQYQDwEGBQABBhAPAQYFAAEGEA8BBgUAAQYQDwECAQwDAAEKAQQRDwEGAwABBg0PAQoECAEEAwABAgQIAQwIDwEGBQ8DAAEPAwABDwEGCA8BBgUPAwAFDwEGCA8BBgUPAwAFDwEGCA8BBg0AAQYIDwEGDQABBggPAQYCAAEPBwABDwIAAQYIDwEGDQABBggPAQYNAAEGCA8BAgMIAQwFAAEKAwgBBAwPAQYFAAEGEA8BBgUAAQYQDwEGBQABBhAPAQYFAAEGEA8BAgEIAQwBAAEKAQgBBBIPAQYBAAEGFA8BBgEAAQYKDw==","v":"qQACAQMAAgEQAAIBAwABAREABgERAAYBEQAHARIAAwEUAAMBFQABARYAAQEWAAEBFgABARQABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQETAAMBFAADARQAAwEUAAMBFAADARQAAwEPAA0BCgANAQoAAgEBAAcBAQACAQoADQEKAA0BDgAFARIABQESAAUBEgAFARIABQEUAAEBFgABARYAAQELAA==","fire":[],"ports":[[196,11,49,16,3]],"doorInfo":[{"cells":[[11,49,16,3,2]],"branch":""}],"falls":[],"senTerrain":{"0":0},"terrainVariants":{"0":[[[169,15],[175,15],[262,15],[266,15]],"qgABAQMAAQERAAIBAwABAREABgERAAYBEQABAQEAAwEUAAMBFAADARUAAQEWAAEBFgABARYAAQEUAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEgAFARIABQESAAUBEwADARQAAwEUAAMBFAADARQAAwEUAAMBDwANAQoADQEKAAIBAQAHAQEAAgEKAA0BCgANAQ4ABQESAAUBEgAFARIABQESAAUBFAABARYAAQEWAAEBCwA="]},"guideSites":[[11,8,"秘密姬克缇","197/4","沿深海去底部的战场，经北面的入口进屋，再进里间。海象雕像的后续互动需要低 SEN。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[218,1115]],"seams":[],"caps":[[195,218],[1138,1115]],"jumps":[],"fires":[],"sites":[[195,218]],"destinations":[[0,1138,1115]],"arrivals":[[1115,1115]],"gates":[]}]}},
"198": {"n":"地下牢 · 内侧","w":50,"h":22,"g":"aQ8BCgEIAQwvDwEGAQABBi8PAQYBAAEGLw8BBgEAAQYCDwEKEAgBDAIPAQoJCAEMDg8BBgEAAQYCDwEGBg8BBgYPAQICAAEEAg8BAgIAAQQGDwEGDg8BBgEAAQYCDwEGBg8BBgYPAQICAAEEAg8BAgIAAQQGDwEGDg8BBgEAAQYCDwEGBgABBgYAAQICAAEEAg8BAgIAAQQGAAEGDg8BBgEAAQYCDwEGAQ8FAAEGAQ8FAAECAgABBAIPAQICAAEEAQ8FAAEGDQ8BCgEEAQABAgIIAQQGAAEGBgABAgIAAQQCDwECAgABBAYAAQYNDwEGAQ8BAAQPBgABDwYABA8CAAQPBgABBg0PAQYBDwEABg8BAAYPAQAHDwIABg8BAAMPAQYNDwEGAQ8iAAEGDQ8BBgEPIgABBg0PAQIBDAEAAQogCAEEDg8BBgEAAQYvDwEGAQABBi8PAQYBAAEGLw8BBgEAAQYvDwEGAQABBi8PAQYBAAEGKg8=","v":"aQADAS8AAwEvAAMBLwADAQIAEgEbAAMBAgABAQYAAQEGAAQBGwADAQIAAQEGAAEBBgAEARsAAwECABIBBgAGAQ8AAwECAAEBAQAGAQEACQEHAAUBDgAYAQYABgEOAAEBAQABAQQABgEBAAYBBAACAQQABgEOAAEBAQABAQYAAQEGAAEBBwACAQYAAQERAAEBAQAiAQ4AAQEBACIBDgADATAAAgEwAAIBMAACATAAAgEwAAIBMAACASsA","fire":[],"ports":[[152,6,3,3,16],[215,6,21,6,4]],"doorInfo":[{"cells":[[6,3,3,16,0]],"branch":"","condition":"失控事件期间封闭，事件结束后恢复"},{"cells":[[6,21,6,4,0]],"branch":"","condition":"失控事件期间封闭，事件结束后恢复"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[206,1006]],"seams":[],"caps":[[156,206],[1056,1006]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,156,206],[1,1056,1006]],"arrivals":[[206,206],[1006,1006]],"gates":[]}]}},
"199": {"n":"凄惨的旅宿 · 事件房间","w":55,"h":20,"g":"/w9dDwEKBAgBDDEPAQYEDwEGMQ8BBgQPAQYxDwEGAw8BAAEGMQ8BBgEAAg8BAAEGMQ8BBgQAAQYxDwEGAQ8DAAEGMQ8BAgQIAQT/D2oP","v":"/wD/AAcAAQEzAAEBAgABATMABAE0AAMB/wCiAA==","fire":[],"ports":[],"doorInfo":[],"falls":[],"tone":[85,-187,0,0],"inlets":[{"points":[[21,12]],"sources":[[112,23,15],[112,29,15]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[[681,681]],"gates":[]}]}},
"200": {"n":"公爵宅 · 东翼侧室","w":20,"h":30,"g":"kQABBAsPAQIHAAEECw8BAgcAAQQLDwECAgAGDwsAAQICAAYPCwABAhMAAQICAAUIAQwLAAECBwABBAsAAQIHAAEECwABAggACwj/AAgA","v":"zgALAQkACwEDABEBCQALAQkACwEJAAsB/wAcAA==","fire":[],"ports":[[76,0,12,21,16]],"doorInfo":[{"cells":[[0,12,21,16,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[206,15],[207,15],[215,15],[216,15],[228,15],[236,15],[276,15],[286,15],[306,15],[307,15],[310,15],[313,15],[315,15],[316,15]],"0AAHAQsAAgEBAAcBBAARAQkACgELAAoBCwACAQEAAgEBAAEB/wAeAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[240,241]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,240,241]],"arrivals":[[241,241]],"gates":[]}]}},
"201": {"n":"叹息的海边 · 浸水","w":28,"h":70,"g":"Mg8BAFIPAQAyDwEAEQ8BAA8PAQAPDwEAOw8BABsPAQAbDwEANw8BABsPAQA3DwEANw8BADcPAQA1DwMANQ8BABsPAQAbDwEANw8BADcPAQA3DwEANw8BABsPAQAyDwYAGw8BABsPAQAbDwEANw8BABsPAQAbDwEAGw8DADcPAQA5DwEANw8BADcPAQBSDwEAGw8BADcPAQAbDwEANw8BABsPAQAbDwEAGw8BABoPAwAZDwMAGA8FAAoP","v":"/wD/AP8A/wAzAAYBGwABARsAAQEbAAEB/wD/AGwAAQEbAAEBGwABARsAAQEaAAMBGQADARgABQEKAA==","fire":[],"ports":[[28,6,38,22,13],[93,15,69,30,1]],"doorInfo":[{"cells":[[6,38,22,13,2]],"branch":""},{"cells":[[14,69,30,1,2],[15,69,30,1,2],[16,69,30,1,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[1070,1071],[1947,1919]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1070,1071],[1,1947,1919]],"arrivals":[[1071,1071],[1919,1919]],"gates":[]}]}},
"202": {"n":"混沌迷宫","w":36,"h":23,"g":"BQ8CAAIPBgACDwYAAg8CAAIPAwAGDwIAAg8BAAEPAQADDwEAAg8DAAEPAwABDwIAAg8CAAMPAQAEDwUAAQ8CAAEPAQABDwMAAQ8BBAMPAQIBAAEPAQABDwQAAg8DAAIPAQABDwEAAQ8BAAEPAgABDwEAAQ8CAAIPAQAEDwECAQ8BAAEPAQABDwEAAg8DAAQPBwABDwEAAQ8BBA8PAQIDAAEPBAACDwIAAQ8BAAEPAgABDwEECA8BAAgPAQIBDwIAAQ8DAAIPAwABDwIAAQ8BAAEEBw8DAAcPAQIBAAEPAgABDwUAAg8BBAYPAQABDwIAAg8EAAsPAQIBDwEAAQ8BAAMPAQQBDwEABQ8MAAEPAQAFDwEAAQIBAAIPAwABDwEEAQ8BAAQPDAABDwIABQ8BAAECAg8BAAEPAwABBAEPGgABAgEPAgABDwIAAQ8BBAEPCgABDwMAAQ8LAAECAg8BAAEPAQABDwIABAgBDAEAAQ8LAAEPAgABDwEKBAgBAAQPAgADDwIAAQ8BBAEPAQACDwoAAQ8BAAEPAQIBDwEAAQ8BAAEPBwABDwEAAQ8CAAEEAg8CAAEPAQABDgMAAQ4BAAIPAQACDwECAQABDwMAAQ8EAAEPBAABDwIAAQwFDwEGAQ8BAAEPAQYFDwEKBAABDwEAAg8GAAIPAgABDwEABQgBBAMAAQIFCAIAAQ8BAAEPBQABDwUAAg8CAAEPAQABDwEAAg8BBAMAAQICAAEPAgABDwMAAQ8EAAMPBgABDwIAAQ8DAAEPAQQDAAECAQ8DAAEPAgABDwUABQ8DAAEPBgADDwEEAwABAgEAAg8CAAEPBQAJDwYAAQ8CAAIPAQQDAAECCAAODwEABw8BAAEEAwABAgEPAQAdDwEAAQwBAAEKAQAPDw==","v":"xgABASIAAwEdAAIBAgAEARUAAQEFAAwBAQABAQUAAQEKAAEBBAAMAQEAAgEFAAEBCgAaAQoACgEBAAMBAQALAQ4AAQEBAAsBAQACARgACgEBAAEBGQABAQEAAwEBAAEBIAABASIAAwEhAAMBIQADASEAAwEhAAMBIQADASIAAQERAA==","fire":[[18,11]],"ports":[[152,31,9,50,14],[165,18,22,35,3],[408,6,9,18,205]],"doorInfo":[{"cells":[[31,9,50,14,2]],"branch":""},{"cells":[[18,22,35,3,2]],"branch":"","mechanism":"castle"},{"cells":[[6,9,18,205,8]],"branch":"","condition":"首次需推进迷宫深层，在 SEN ≥ 31 时与门交谈"}],"falls":[],"boundary":[[18,4,"混沌迷宫／时空迷宫","先与门后的梅贝尔交谈，再调查门选择潜入。内部楼层随挑战生成。"]],"inlets":[{"points":[[6,10]],"sources":[[408,18,27],[408,19,31],[408,19,65],[408,19,99],[408,19,133],[408,19,167],[408,19,201]]}],"guideSites":[[18,4,"潜入混沌迷宫","202/10","调查北门与梅贝尔交谈。之后再次调查，选择潜入混沌迷宫。本周目的初遇也关系到 DLC3 雪园入口。"],[17,9,"篝火旁的梅贝尔","202/30","从大厅篝火到梅贝尔的位置，再向左找门。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[335,342],[366,371],[378,391],[450,451],[198,378],[335,371],[379,451],[450,774]],"seams":[],"caps":[[162,198],[330,366],[355,391],[414,378],[810,774]],"jumps":[],"fires":[[414,378]],"sites":[[162,198],[341,341]],"destinations":[[0,355,391],[1,810,774],[2,330,366]],"arrivals":[[366,366],[391,391],[774,774]],"gates":[558]}]}},
"215": {"n":"地下牢 · 深处","w":50,"h":22,"g":"aQ8BCgEIAQwvDwMGLw8DBgMPAQoYCAEMEg8DBgMPAQYFDwECAQQFDwECAQQFDwECBAABBBIPAwYDDwEGBQ8BAgEEBQ8BAgEEBQ8BAgQAAQQSDwMGAw8BBgEPAgACDwECAQQBDwIAAg8BAgEEAQ8CAAIPAQIEAAEEEg8DBgMPAQYFAAECAQQFAAECAQQFAAECBAABBBIPAwYDDwEGBQABAgEEBQABAgEEBQABAgQAAQQQDwEKAQgBBAEGAQIDCAEEBQABAgEEBQABAgEEBQABAgQAAQQQDwEGAg8BBgUPBQACDwUAAg8FAAUPAQYQDwEGAg8BAAYPAQAGDwEABg8BAAgPAQYQDwEGAg8dAAEPAQYQDwEGAg8dAAEPAQYQDwECIAgBBP8POg8=","v":"aQADAS8AAwEvAAMBAwAaARIAAwEDAAEBBQACAQUAAgEFAAYBEgADAQMAAQEFAAIBBQACAQUABgESAAMBAwABAQEAAgECAAIBAQACAQIAAgEBAAIBAgAGARIAAwEDABoBEgADAQMAGgEQACIBEAABAQIAAQEFAAUBAgAFAQIABQEFAAEBEAABAQIAAQEGAAEBBgABAQYAAQEIAAEBEAABAQIAHQEBAAEBEAABAQIAHQEBAAEBEAAiAf8AOgA=","fire":[],"ports":[[198,6,3,6,20]],"doorInfo":[{"cells":[[6,3,6,20,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[156,206]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,156,206]],"arrivals":[[206,206]],"gates":[]}]}},
"252": {"n":"食尸鬼的巢穴","w":34,"h":28,"g":"IwABBAMPAQIcAAEEAQ8BAAEPAQABDwECDwABBAEAAQ8BAAECBwABBAEPAwACDwECDAABBAIPAQABDwEAAQ8BAgYAAQQCDwEAAw8BAgwAAQQHDwECBQABBAIPAwABDwECCwABBAkPAQIEAAEEAQ8FAAEPAQIKAAEEAw8EAAMPAQIDAAEEAQ8EAAMPAQIIAAEEBA8EAAIPAQoEAAEEBwACDwECBwABBAEPBgADDwECBAABBAIPBgACDwECBQABBAIPBwABDwEKBgABDAYABA8BAgMAAQQDDwgAAQIGAAEEAg8GAAIPAQIDAAEEBA8GAAEPAQIFAAEEAw8HAAIPAQIBAAEEAQ8LAAECBQABBAEPAQABDwUAAQ8BAAIPAQIBAAEEAg8KAAEPAQIEAAEEAg8HAAEPAQACDwECAQQCDwgAAQ8BAAEPAQIFAAEMCgACDwEGAQ8JAAEPAgABCgcAAQwCAAEPBQABDwEABA8HAAEKAwgJAAEMCAADDwgAAQoOAAIIAQwPAAEPAQIQAAEEDgABDwEAAQIRAAEMAQACDwgAAQ8CAAEKEwABDAMPAQABCgEIAQwBAAMPAQoBCBUAAQwBAAEKAQgDAAQIGAABCJ8A","v":"RgABAQEAAQEfAAMBIAABASEAAwEeAAUBEAAEAQkABAERAAQBCAAHAQwABgELAAYBCwAHAQkABgEMAAgBCgAGAQsABgELAAcBBgALAQoABQEBAAEBBwAKAQkABwEBAAEBBgAIAQEAAQEIAAoBBAAJAQEAAgEJAAIBAQAFAQYABwEOAAgBAwAIARIADwETAA4BFQABAQIACAEBAAIBGAABAQMAAQHdAA==","fire":[],"ports":[[113,3,4,29,20]],"doorInfo":[{"cells":[[3,4,29,20,4]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[139,173]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,139,173]],"arrivals":[[173,173]],"gates":[]}]}},
"260": {"n":"库因兰德 · 电影院门前","w":25,"h":35,"g":"FA8BAgQARA8BACIPAgA0DwEAEQ8LAAIPBAADDwEABA8LAAIPAQACDwEADQ8LAA8PAwACDwUADw8QAAgPBQABDwsACA8NAAMPAgAIDwwAAw8BAAkPEAAIDxIABw8HAAEPAgACDwcABg8TAAYPAQADDwIAAQ8MAAYPAQADDwcABQ8DAAYPCwAFDwMABw8KAAUPAwAHDwMAAw8EAAIPAQACDwMABg8TAAYPEwAGDw8AAQ8DAAYPAQADDwQAAQ8JAAcPEgB/Dw==","v":"tgABAREACwECAAQBCAALAQIAAQECAAEBDQALAQ8AAwECAAUBDwAQAQgABQEBAAsBCAANAQMAAgEIAAwBAwABAQkAEAEIABIBBwAHAQEAAgECAAcBBgATAQYAAQEDAAIBAQAMAQYAAQEDAAcBBQADAQYACwEFAAMBBwAKAQUAAwEHAAMBAwAEAQIAAQECAAMBBgATAQYAEwEGAA8BAQADAQYAAQEDAAQBAQAJAQcAEgF/AA==","fire":[],"ports":[[57,0,9,30,53],[274,18,24,12,15]],"doorInfo":[{"cells":[[0,8,30,53,4],[0,9,30,53,4]],"branch":""},{"cells":[[18,24,12,15,8]],"branch":"","condition":"约会中选择电影，当次尚未看过"}],"falls":[],"tone":[-68,-68,0,68],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[288,15]],"tgABAREACwECAAQBCAALAQIAAQECAAEBDQALAQ8AAwECAAIBAQACAQ8AEAEIAAUBAQALAQgADQEDAAIBCAAMAQMAAQEJABABCAASAQcABwEBAAIBAgAHAQYAEwEGAAEBAwACAQEADAEGAAEBAwAHAQUAAwEGAAsBBQADAQcACgEFAAMBBwADAQMABAECAAEBAgADAQYAEwEGABMBBgAPAQEAAwEGAAEBAwAEAQEACQEHABIBfwA="]},"inlets":[{"points":[[18,25]],"sources":[[274,12,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[226,235],[260,264],[489,490],[640,643],[201,226],[235,260],[264,489],[490,640]],"seams":[],"caps":[[225,226],[618,643]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,225,226],[1,618,643]],"arrivals":[[201,201],[643,643]],"gates":[]}]}},
"261": {"n":"卡罗尔川 · 地下室","w":33,"h":30,"g":"IwABCgEIAQweAAEGAQABAgEMHQABBgEAAQ8BBh0AAQYBAAEPAQYdAAEGAgABBh0AAQYCAAEGHQABBgIAAQYdAAEGAgABBh0AAQYCAAEGHQABBgIAAQYdAAEGAgABBh0AAQYCAAECBAgBDBgAAQYCAAEGBA8BBhgAAQYCAAEGBA8BBhgAAQYCAAIPAQACDwEGGAABBgIAAQ8EAAECEwgBDAQAAQYEAAEPAgABBgQPAQYEDwEGBA8BBgQPAQYEAAEGAgABDgQAAQYDDwEAAQYDDwEAAQYDDwEAAQYDDwEAAQYEAAEGAgABBgIPAgABBgEPAgABDwEGAg8BAAEPAQYBDwIAAQ8BBgMAAQ8BBgQAAQYCAAECAQgBDAIAAQYEAAEGBAABBgQAAQYEAAEGBAABBgIAAw8CAAEPBAABDwQAAQ8EAAEPBAABBgQAAQYCAAMPAgADDwEABA8BAAQPAQAEDwEAAQ8BBgQAAQYMAAEPDgABBgQAAQYbAAEGBAABAhsIAQSGAA==","v":"ZwEBACABAQD/ASsBBAAdAQQAHAECAAEBAgAcAQEAIgEBAAMBBAABAQQAAQEEAAEBBAAIAQEABQEEAAEBBAABAQQAAQEEAAgBAwADAQEAAgEBAAEBAgABAQEAAQEBAAIBAQAEAQEACAEDAB4BAwACAQEABAEBAAQBAQAEAQEADAEDAAIBAwABAQQAAQEEAAEBBAABAQEAEgEBANcB","fire":[],"ports":[[31,3,2,87,42]],"doorInfo":[{"cells":[[3,2,87,42,8]],"branch":""}],"falls":[],"inlets":[{"points":[[28,19]],"sources":[[180,15,14]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[168,169],[565,567],[600,603],[768,773],[775,787],[806,808],[102,168],[169,565],[567,600],[603,768],[655,787],[773,806],[775,808]],"seams":[],"caps":[[69,102]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,69,102]],"arrivals":[[102,102],[655,655]],"gates":[]}]}},
"271": {"n":"混沌迷宫 · 古王的 Boss 房","w":30,"h":40,"g":"hQ8DADkPAwA1DwIAAg8DAAIPAgAWDwUAFg8CAAEPBQABDwIAEw8LABMPCwASDwEAAQ8JAAEPAQATDwkAFQ8JABQPAQAEDwEABA8BABgPAQAbDwEAAQ8BAAEPAQAbDwEAHQ8BABwPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAbDwMAGw8DABsPAwAaDwEAAw8BAKMP","v":"/wD/AP8A/wC0AA==","fire":[],"ports":[],"doorInfo":[],"falls":[],"guideSites":[[14,16,"盘上的古王","271/11","达到深度 9 后，前往随后出现的 Boss 房。地图定位的是房内事件，随机楼层之间没有固定走法。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[494,464]],"jumps":[],"fires":[],"sites":[[494,464]],"destinations":[],"arrivals":[],"gates":[]}]}},
"273": {"n":"少女的噩梦 · 守门人","w":35,"h":36,"g":"CQ8BAAkPAQAYDwEABg8BAAIPAQAcDwEAAg8BAAQPAQAaDwEABw8BABcPAQAIDwEAAw8BABUPAQAIDwEAAw8BADwPAwAaDxAAEw8QABMPCgAEDwIAEw8QABMPEAAXDwgAFw8MABcPDwABDwEAEQ8BAAEPDQABDwEAEw8BAAUPBwABDwEAGg8DABsPAQABDwkAAQ8BABcPAQABDwgAGw8IAB4PAQAKDwEAFw8BAB8PCAAaDwEAAQ8NABUPAQAHDwYAHA8BAAEPBQAdDwEAAQ8EAB4PAQABDwMAIA8DACAPAwAgDwMAIA8DACAPAwAgDwMACQ8=","v":"/wAEAAMBGgAQARMAEAETAAoBBAACARMAEAETABABFwAIARcADAEXAA8BFQANARsABwEcAAMBHQAJARsACAEbAAgBHgABASIAAQEfAAgBHAANAR0ABgEeAAUBHwAEASAAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEJAA==","fire":[],"ports":[[178,24,35,21,12],[194,15,7,13,34]],"doorInfo":[{"cells":[[23,35,21,12,2],[24,35,21,12,2],[25,35,21,12,2]],"branch":""},{"cells":[[15,7,13,34,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[855,859],[894,899],[295,855],[859,894],[899,1214]],"seams":[],"caps":[[260,295],[1249,1214]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1249,1214],[1,260,295]],"arrivals":[[295,295],[1214,1214]],"gates":[]}]}},
"274": {"n":"电影院洛夫克拉夫特","w":26,"h":22,"g":"hwAODwoABA8EAAMPBQADDwcAAg8QAAEPBwACDxAAAQ8HAAIPEAABDwcAAg8QAAEPCAABDxAAAQ8IAAEPEAABDwgACA8BAAkPDwABDwEAAQ8XAAEPAQABDxcAAQ8BAAEPjgA=","v":"hwEOAAoBBAAEAQMABQEDAAcBAgAQAQEABwECABABAQAHAQIAEAEBAAcBAgAQAQEACAEBABABAQAIAQEAEAEBAAgBCAABAQkADwEBAAEBAQAXAQEAAQEBABcBAQABAQEAjgE=","fire":[],"ports":[[260,12,13,18,25],[260,12,16,18,25]],"doorInfo":[{"cells":[[12,13,18,25,2]],"branch":""},{"cells":[[12,16,18,25,2]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[376,402]],"seams":[],"caps":[[350,376],[428,402]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,350,376],[1,428,402]],"arrivals":[[402,402]],"gates":[]}]}},
"275": {"n":"库因兰德 · 迷途入口","w":40,"h":25,"g":"iA8EAD4PAgAEDwIABg8BAgMAFA8BCAEMAgABDwIAAQ8CAB4PAQABBAgABg8ECBQPAQABBAgADg8BAAEPAwABDwsAAQQIABQPCwABBAsAAw8FAAIPCwAGDwEAAQ8LAAMPBAADDwsABg8BAAEPDAABDwYAAg8LAAYPAQABDwkAAQ8EAAEPBAACDwsABg8BAAEPEwACDxAAAQ8BAAEPCgABDwMAAQ8EAAIPDAADDwEAAQ8BAAYPHAADDwEAAQ8BAAEEBQ8gAAEPAQAHDw0AAg8QAAEPAQABDwEABQ8MAAMPEAABDwEAAQ8BAAQPAwABDwgAAQ8BAAIPAgADDwUAAw8DAAEPAQABDwEABA8IAAEPAQABDwMAAg8CAAMPBQADDwMAAQ8BAAEPCwABDwcAAg8QAAEPAQABBCYPAQABBCYP","v":"ygACAQQAAgEgAAIBAQACAQEAAgEgAAgBIAAIARQACgECAAgBFAAKAQIACwEDAAUBAgALAQgACwEDAAQBAwALAQgADAEBAAYBAgALAQgACQEBAAQBAQAEAQIACwEIABMBAgAQAQMACgEBAAMBAQAEAQIADAEDAAEBCAAcAQMAAQEIACABCQANAQIAEAEDAAEBBQAMAQMAEAEDAAEBBAADAQEACAEBAAEBAgACAQMABQEDAAMBAwABAQQACAEBAAEBAQADAQIAAgEDAAUBAwADAQMACwEBAAcBAgAQAVEA","fire":[],"ports":[[57,39,9,1,53],[276,6,5,15,18]],"doorInfo":[{"cells":[[39,8,1,53,6],[39,9,1,53,6]],"branch":""},{"cells":[[5,5,14,18,8],[6,5,15,18,8]],"branch":""}],"falls":[],"tone":[-68,-68,0,68],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[245,246],[286,289],[390,398],[409,412],[423,430],[492,493],[533,535],[575,580],[660,663],[246,286],[289,409],[358,398],[390,430],[412,492],[423,663],[493,533],[535,575],[580,660]],"seams":[],"caps":[[206,246],[399,398]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,399,398],[1,206,246]],"arrivals":[[245,245],[246,246],[358,358]],"gates":[]}]}},
"276": {"n":"未知迷途","w":30,"h":20,"g":"QwABBA4PAQIOAAEEAw8BAAoPAQIOAAEEAw8BAAoPAQIOAAEEBA8JAAEPAQIOAAEEAgACDwkAAQQBAg4AAQQCDwIICQABDwECDgABBAIPCAAEDwECDgABBAoAAQ8DAAECDgABBAoAAQ8DAAECDgABBAIAAg8GAAEPAgABDwECDgABBAQPBgABDwIAAQ8BAg4AAQQCDwgAAQ8DAAECDgABBAEAAg8HAAEPAgABDwECDgABBAEAAg8HAAEPAgABDwECDwAFCAEMAgABCgUIFQABBAIAAQIaAAEEAgABAhoAAQQCAAECDQA=","v":"ogAJARUACgESAAsBEwAIARQACgEUAAoBFAACAQIABgEYAAYBFgAIARcABwEXAAcBGgACARwAAgEcAAIBHAACAQ4A","fire":[],"ports":[[277,16,5,109,33],[275,15,19,6,6]],"doorInfo":[{"cells":[[16,5,109,33,8]],"branch":"","condition":"约会期间进入未知迷途"},{"cells":[[14,19,5,6,2],[15,19,6,6,2]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[349,15]],"ogAJARUACgESAAsBEwAIARQACgEUAAoBFAACAQIABgEYAAYBFgAIARcABwEXAAcBGgACARwAAgEcAAIBHAACAQ4A"]},"inlets":[{"points":[[16,5]],"sources":[[277,6,34]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[165,166],[554,555],[165,555]],"seams":[],"caps":[[585,555]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,166,166],[1,585,555]],"arrivals":[[166,166],[554,554],[555,555]],"gates":[]}]}},
"277": {"n":"未知迷途 · 深处","w":120,"h":35,"g":"/wD/AKoAAQQdDwECWQABBB0PAQJZAAEEHQABAlkAAQQBAAEKGQgBDAEAAQJZAAEEAQABAhkAAQQBAAECWQABBAEAAQIZAAEEAQABAlkAAQQBAAECGQABBAEAAQJZAAEEAQABAhEAAQQIDwEAAQJZAAEEAQABAhEAAQQIDwEAAQJZAAEEAQABAhEAAQQJAAECWQABBAEAAQIRAAEEAQABCgcIWgABBAEAAQIRAAEEAQABAmEAAQQBAAECEQABBAEAAQJhAAEEAQABAhEAAQQBAAECYQABBAEAAQIRAAEEAQABAmEAAQQBAAECEQABBAEAAQJhAAEEAQABAhEAAQQBAAgPAQJZAAEEAQABAhEAAQQBAAgPAQJZAAEEAQABAhEAAQQJAAECDgABBEsPAQABAhIABwgBDAEAAQIOAAEESw8BAAECGQABBAEAAQIOAAEETAABAhkAAQQBAAECDgABBAEAAQpKCBoAAQQBAAECDgABBAEAAQJkAAEEAQABAg4AAQQBAAECZAABBAEAAQIOAAEEAQABAmQAAQQBAAECDgABBAEAAQJkAAEEAQABAg4AAQQBAAECZAABBAEAAQIOAAEEAQABAmQAAQQBAAECDgABBAEAAQJlAAEICgA=","v":"/wD/AP8AnAAdAVsAAQEbAAEBWwABARsAAQFbAAEBGwABAVsAAQEbAAEBWwABARsAAQFbAAEBGwABAVsAAQETAAkBWwABARMAAQFjAAEBEwABAWMAAQETAAEBYwABARMAAQFjAAEBEwABAWMAAQETAAEBYwABARMAAQFjAAEBEwABAWMAAQETAAkBWwABARsAAQFbAAEBGwABARAATAEbAAEBEAABAWYAAQEQAAEBZgABARAAAQFmAAEBEAABAWYAAQEQAAEBZgABARAAAQFmAAEBEAABAWYAAQEQAAEBcQA=","fire":[],"ports":[[276,6,34,16,5],[279,57,26,114,26]],"doorInfo":[{"cells":[[6,34,16,5,2]],"branch":""},{"cells":[[57,26,114,26,0]],"branch":"","condition":"约会中穿过东口，随机触发（1/6）"}],"falls":[],"inlets":[{"points":[[109,33]],"sources":[[276,16,5]]},{"points":[[57,26]],"sources":[[279,29,26]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[921,949],[1781,1789],[2861,2869],[3178,3201],[921,3201],[949,1789],[1781,2861],[2869,4069]],"seams":[],"caps":[[3177,3178],[4086,3966]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,4086,3966],[1,3177,3178]],"arrivals":[[3177,3178],[4069,4069]],"gates":[]}]}},
"279": {"n":"未知迷途 · 尽头","w":120,"h":35,"g":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AEsA8A94AHgI/wD/AP8ASwA=","v":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8APAB4Af8A/wD/AMMA","fire":[],"ports":[[277,29,26,57,26]],"doorInfo":[{"cells":[[29,26,57,26,0]],"branch":""}],"falls":[],"inlets":[{"points":[[114,26]],"sources":[[277,57,26]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[3150,3234]],"seams":[],"caps":[[3149,3150]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3149,3150]],"arrivals":[[3234,3234]],"gates":[]}]}},
"304": {"n":"秘密的雪园","w":35,"h":50,"g":"3w8KABgPAQACDwUAAg8CABQPBAACDwUAAg8FABAPEgAQDw8AAg8DABAPAwACDwkAAg8EAA4PBAACDw4ADg8TAAIPAQAMDxQAAg8CAAoPBAACDxQACg8DAAIPEwAKDxQAAg8EAAoPEwACDwMADA8DAAIPEQAMDwQAAg8QAA4PEAACDwIAEA8PAAIPAQAUDwMAAg8LABQPAgACDwoAFA8OABYPCgAcDwYAIA8EAB4PBAAgDwIAIA8EACAPAgAgDwQAIA8CACAPBAAeDwQAHA8IABgPCgABDwEAFg8OABQPEAAUDxAAEg8QABoPAwAbDw4Auw8=","v":"3wAKARgAAQECAAUBAgACARQABAECAAUBAgAFARAAEgEQAA8BAgADARAAAwECAAkBAgAEAQ4ABAECAA4BDgATAQIAAQEMABQBAgACAQoABAECABQBCgADAQIAEwEKABQBAgAEAQoAEwECAAMBDAADAQIAEQEMAAQBAgAQAQ4AEAECAAIBEAAPAQIAAQEUAAMBAgALARQAAgECAAoBFAAOARYACgEcAAYBIAAEAR4ABAEgAAIBIAAEASAAAgEgAAQBIAACASAABAEeAAQBHAAIARgACgEBAAEBFgAOARQAEAEUABABEgAQARoAAwEbAA4BuwA=","fire":[],"ports":[[310,17,8,20,6],[107,15,45,39,31]],"doorInfo":[{"cells":[[17,8,20,6,2]],"branch":"","condition":"先推进梅贝尔的初遇事件"},{"cells":[[15,45,39,31,8]],"branch":""}],"falls":[],"portRules":{"310/17/8":["clear","雪园北门"]},"senTerrain":{"31":31,"71":31,"100":31},"terrainVariants":{"31":[[[297,15]],"3wAKARgAAQECAAUBAgACARQABAECAAIBAQACAQIABQEQABIBEAAPAQIAAwEQAAMBAgAJAQIABAEOAAQBAgAOAQ4AEwECAAEBDAAUAQIAAgEKAAQBAgAUAQoAAwECABMBCgAUAQIABAEKABMBAgADAQwAAwECABEBDAAEAQIAEAEOABABAgACARAADwECAAEBFAADAQIACwEUAAIBAgAKARQADgEWAAoBHAAGASAABAEeAAQBIAACASAABAEgAAIBIAAEASAAAgEgAAQBHgAEARwACAEYAAoBAQABARYADgEUABABFAAQARIAEAEaAAMBGwAOAbsA"]},"walkways":{"bands":{"0":0,"1":0,"31":1,"71":1,"100":1},"variants":[{"lines":[],"seams":[],"caps":[[1590,1555]],"jumps":[],"fires":[],"sites":[],"destinations":[[1,1590,1555]],"arrivals":[[1555,1555]],"gates":[]},{"lines":[[261,262],[331,332],[1241,1242],[1275,1276],[261,331],[332,1242],[1241,1276],[1275,1555]],"seams":[],"caps":[[297,262],[1590,1555]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,297,262],[1,1590,1555]],"arrivals":[[1555,1555]],"gates":[]}]}},
"310": {"n":"看护墓地 · 病房","w":28,"h":25,"g":"SQABDw0AFQ8BAgYAFQ8BAgYAFQ8BAgYAAQ8CAAIPAgACDwIAAg8CAAIPAgACDwECBgABDwIAAQ8DAAEPAwABDwMAAQ8DAAEPAQABAgYAAQ8UAAECBgACDxIAAQ8BAgYAAg8SAAEPAQIGAAIPEgABDwECBgACDxIAAQ8BAgYAAg8SAAEPAQIGAAIPEgABDwECBgACDxMAAQIGAAEPBgACDwIAAg8CAAIPAgACDwECBgABDwYAAg8CAAIPAgACDwIAAg8BAgYAAQ8GAAEPAwABDwMAAQ8DAAEPAQABAgcAAQgBDAMAAQoOCAkAAQQBDwIAAQIXAAEEAwABAhcAAQQDAAECFwABBAMAAQIXAAEEAwABAhIA","v":"rAACAQIAAgECAAIBAgACAQIAAgEKAAIBAQADAQEAAwEBAAMBAQADAQEAAQEIABQBCQASAQoAEgEKABIBCgASAQoAEgEKABIBCgATAQgABgECAAIBAgACAQIAAgEKAAYBAgACAQIAAgECAAIBCgAGAQEAAwEBAAMBAQADAQwAAwEaAAIBGQADARkAAwEZAAMBGQADARMA","fire":[[14,11]],"ports":[[312,7,24,9,8]],"doorInfo":[{"cells":[[6,24,9,8,2],[7,24,9,8,2],[8,24,9,8,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"inlets":[{"points":[[20,6]],"sources":[[304,17,8],[317,10,8],[327,12,6]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[215,216],[238,243],[287,294],[188,216],[215,243],[238,294],[287,651]],"seams":[],"caps":[[322,294],[679,651]],"jumps":[],"fires":[[322,294]],"sites":[],"destinations":[[0,679,651]],"arrivals":[[188,188],[651,651]],"gates":[]}]}},
"311": {"n":"熏烟之森 · 岔路尽头","w":30,"h":25,"g":"3w8DABoPBQAWDwsAEw8LABMPCwATDwsAEw8LABQPCQAVDwkAFQ8JABYPBwAXDwcAGQ8DABsPAwAbDwMAHA8BAB0PAQAdDwEADw8=","v":"3wADARoABQEWAAsBEwALARMACwETAAsBEwALARQACQEVAAkBFQAJARYABwEXAAcBGQADARsAAwEbAAMBHAABAR0AAQEdAAEBDwA=","fire":[],"ports":[[182,14,24,15,9]],"doorInfo":[{"cells":[[14,24,15,9,2]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[734,704]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,734,704]],"arrivals":[[704,704]],"gates":[]}]}},
"312": {"n":"看护墓地 · 大厅","w":60,"h":50,"g":"FQABBAQPAQI2AAEEBA8BAjYAAQQEDwECNgABBAQPAQI2AAEEBA8BAicAAQQGDwECBwABBAQPAQInAAEEBg8BAgcAAQQEDwECJQABBCYPAQIUAAEEAg8FAB8PAQIUAAEEAg8FAB8PAQIUAAEEAQ8GAAEPDwACDwkAAQ8CAAEPAQIUAAEEAQ8kAAEPAQIUAAEEAQ8kAAEPAQIUAAEEAQ8kAAEPAQIUAAEEAQ8kAAEPAQIUAAEEAQ8HAAoPAgALDwYAAQ8BAhQAAQQBDwcAAQ8VAAEPBQACDwECFQABDAcAAQ8VAAEPBgABChYAAQQHAAEPFQABDwYAAQIWAAEEBwABDxUAAQ8GAAECFgABBAEAAQ8FAAEPFQABDwQAAQ8BAAECFgABBAEAAQ8FAAEPFQABDwQAAQ8BAAECFgABBAcAAQ8VAAEPBgABAhYAAQQHAAEPFQABDwYAAQIWAAEEAQABDyAAAQ8BAAECFgABBAEAAQ8gAAEPAQABAhYAAQQkAAECFgABBAcAAQ8VAAEPBgABAhYAAQQBAAEPBQABDxUAAQ8EAAEPAQABAhYAAQQBAAEPBQABDxUAAQ8EAAEPAQABAhYAAQQHAAEPFAACDwYAAQIWAAEEBwABDxQAAg8GAAECBQABBAMAAQIJAAEEAw8BAAEPBQABDxQAAg8EAAEPAQAHDwMAAw8HAAEEAw8BAAEPBQABDxUAAQ8EAAEPAQAHDwMAAw8HAAEEAw8HAAEPFQABDwYABw8DAAMPBwABBAoACg8CAAsPBgACDwkAAg8IAAEIAQwwAAIPCQABBCUAAQoBDAkAAg8JAAEEAQ8kAAECAQAKCAoAAQQBDyQAAQIVAAEEAg8BAAIPAgACDxkAAg8BAAECFgAJCAEMBgABDwIAAQ8CAAEPAgABDwMAAQoHCCAAAQQGAAEPAgABDwIAAQ8CAAEPAwABAicAAQQDDxAAAQInAAEEAw8DAAEPAgABDwIAAQ8CAAEPAgABDwECJwABBAMPAwABDwIAAQ8CAAEPAgABDwIAAQ8BAigAEwjOAA==","v":"FgEEADgBBAA4AQQAOAEEADgBBAApAQYACQEEACkBBgAJAQQAJwEmABYBAgAFAR8AFgECAAUBHwAWAQEABgEBAA8BAgAJAQEAAgEBABYBAQAkAQEAFgEBACQBAQAWAQEAJAEBABYBAQAkAQEAFgEBAAcBCgACAQsABgEBABYBAQAHAQEAFQEBAAUBAgAeAQEAFQEBACUBAQAVAQEAJQEBABUBAQAfAQEABQEBABUBAQAEAQEAGgEBAAUBAQAVAQEABAEBACABAQAVAQEAJQEBABUBAQAfAQEAIAEBABoBAQAgAQEAXAEBABUBAQAfAQEABQEBABUBAQAEAQEAGgEBAAUBAQAVAQEABAEBACABAQAUAQIAJQEBABQBAgAbAQMAAQEBAAUBAQAUAQIABAEBAAEBBwADAQMACAEDAAEBAQAFAQEAFQEBAAQBAQABAQcAAwEDAAgBAwAHAQEAFQEBAAYBBwADAQMAEgEKAAIBCwAGAQIACQECADoBAgA6AQIACgEBADsBAQA7AQIAAQECAAIBAgAZAQIAKAEBAAIBAQACAQEAAgEBADIBAQACAQEAAgEBAAIBAQAsAQMAOQEDAAMBAQACAQEAAgEBAAIBAQACAQEAKQEDAAMBAQACAQEAAgEBAAIBAQACAQEA/wELAQ==","fire":[],"ports":[[310,9,7,7,23],[323,4,34,9,18],[317,38,9,10,9],[313,50,31,8,18],[316,50,31,8,18],[328,24,0,12,88]],"doorInfo":[{"cells":[[9,7,7,23,8]],"branch":""},{"cells":[[4,34,9,18,8]],"branch":"","hint":"门锁着时，带万能钥匙到门前调查。","condition":"首次需万能钥匙"},{"cells":[[38,9,10,9,2]],"branch":"","condition":"拉下四楼的升降棺拉杆"},{"cells":[[49,31,8,18,8],[50,31,8,18,8],[51,31,8,18,8]],"branch":"尚未摆脱夜之贵妇人"},{"cells":[[49,31,8,18,8],[50,31,8,18,8],[51,31,8,18,8]],"branch":"已摆脱夜之贵妇人"},{"cells":[[23,0,11,88,8],[24,0,12,88,8]],"branch":"","mechanism":"cemeteryLights"}],"falls":[],"tone":[-14,-14,-14,0],"senTerrain":{"0":0},"terrainVariants":{"0":[[[1804,15],[1862,15],[1865,15]],"FgEEADgBBAA4AQQAOAEEADgBBAApAQYACQEEACkBBgAJAQQAJwEmABYBAgAFAR8AFgECAAUBHwAWAQEABgEBAA8BAgAJAQEAAgEBABYBAQAkAQEAFgEBACQBAQAWAQEAJAEBABYBAQAkAQEAFgEBAAcBCgACAQsABgEBABYBAQAHAQEAFQEBAAUBAgAeAQEAFQEBACUBAQAVAQEAJQEBABUBAQAfAQEABQEBABUBAQAEAQEAGgEBAAUBAQAVAQEABAEBACABAQAVAQEAJQEBABUBAQAfAQEAIAEBABoBAQAgAQEAXAEBABUBAQAfAQEABQEBABUBAQAEAQEAGgEBAAUBAQAVAQEABAEBABcBAQAIAQEAFAECABoBAQACAQEABwEBABQBAgAbAQMAAQEBAAUBAQAUAQIABAEBAAEBBwADAQMACAEDAAEBAQAFAQEAFQEBAAQBAQABAQcAAwEDAAgBAwAHAQEAFQEBAAYBBwADAQMAEgEKAAIBCwAGAQIACQECADoBAgA6AQIACgEBADsBAQA7AQIAAQECAAIBAgAZAQIAKAEBAAIBAQACAQEAAgEBADIBAQACAQEAAgEBAAIBAQAsAQMAOQEDAAMBAQACAQEAAgEBAAIBAQACAQEAKQEDAAMBAQACAQEAAgEBAAIBAQACAQEA/wELAQ=="]},"controls":[[23,24,"cemeteryLights"]],"inlets":[{"points":[[50,32]],"sources":[[316,8,19]]}],"guideSites":[[23,24,"大厅中央灯台","312/56","出房乘棺回一楼。走到大厅中央，分别用火种点亮三盏灯，再从右上回到棺内。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[83,84],[487,491],[606,607],[630,638],[671,690],[698,700],[1060,1061],[1454,1463],[1566,1574],[1969,1970],[2104,2112],[2144,2149],[2172,2204],[83,1463],[487,607],[491,671],[606,2106],[630,690],[638,698],[700,1060],[1061,2201],[1454,1574],[1969,2149],[2112,2172],[2144,2204]],"seams":[],"caps":[[24,84],[429,489],[578,638],[1910,1970],[2044,2104]],"jumps":[],"fires":[],"sites":[[1463,1463],[1463,1463]],"destinations":[[0,429,489],[1,2044,2104],[2,578,638],[3,1910,1970],[4,1910,1970],[5,24,84]],"arrivals":[[83,83],[84,84],[489,489],[638,638],[1970,1970],[2104,2104]],"gates":[83,84,143,203,263,323,383,443,503,563,638,923]}]}},
"313": {"n":"看护墓地 · 通向病房的走廊","w":90,"h":40,"g":"Aw9KABAPDgABCgIIAQwDAAEKAggBDC8AEg8OAAEGAg8BAgMIAQQCDwEGGwABChIIAQwSDw4AAQYCDwEGAw8BBgIPAQYbAAEGEg8BBhIPDgABBgkPAQYbAAEGEg8BBhIPDgABBgEPAQAFDwEAAQ8BBhsAAQYBDwEAAg8BAAIPAwACDwQAAg8BBhIPDgABBgEPAQAHDwEGGwABBggABA8EAAIPAQYSDw4AAQYDDwEABQ8BBhsAAQYBDwEAAw8DAAQPBAACDwEGEg8OAAEGCQ8BBhsAAQYCAAIPAQ4BDwQAAg8CAAEOAwABBhIPDgABBgEPAQAHDwECGwgBBAEPAQABDwEAAQYBDwEAAg8BAAIPAgABBgIAAQ8BBhIPAQABCgwIAQQCAAIPAgAgDwMAAQ8BBgEPAQACDwEAAg8CAAEGAgABDwEGEg8BAAEGNA8CAAEPAQYBDwcAAQ8BBgEPAQABDwEGEg8BAAEGMw8EAAEGAQ8CAAIPAwABDwEGAQ8CAAEGEg8BAAEGIAAJDwcAAg8FAAEGAQ8CAAYPAQYBDwEAAQ8BBhIPAQABBgEPHwAJDwoAAQ8DAAEGAw8BAAUPAQYCAAEPAQYSDwEAAQYBDwoAAQoFCAEMDgABCg0IAQwGAAIPAQYJDwEGAgABDwEGEg8BAAEGAQ8EAAEKBQgBBAUAAQYCAAEPAQABCgkIAQQNAAEGAQ8EAAMPAQIJCAEEAQ8CAAEGEg8BAAECAQgBDAMAAQYLAAEGBAABBhcAAQYBDwIAAQoECAEECQ8BBgIPAQABBhIPAwABBgMAAQYLAAEGBAABBhcAAQYDAAEGBQAJDwEGAQ8CAAEGEg8DAAEGAwABBgsAAQYBAAEPAgABBhcAAQYCAAEPAQYFAAkPAQYCAAEPAQYSDwMAAQIDCAEECwABBgMAAQ8BBhcAAQYBDwIAAQYFAAkPAQYCAAEPAQYSDxMAAQYEAAEGFwABBgIAAQ8BBgUACQ8BBgEPAQABDwEGEg8TAAEGAQACDwEAAQIXCAEEAQACDwEGBQAJDwEGAQ8CAAEGEg8TAAEGBAAZDwIAAQ8BBgUACQ8BBgEPAQABDwEGEg8TAAEGAQ8DABkPAwABBgUACQ8BBgIAAQ8BBhIPEwABBgQAGw8BAAEGBQAJDwEGAgABDwEGEg8TAAEGBAAbDwEAAQYFAAkPAQYDAAEGEg8TAAEGAQABDwIAGw8BAAEGBQAJDwEGAwABBgUPAQoDCAEMCA8TAAEGAQABDwIAGQ8DAAEGBQAJDwEGAwABAgUIAQQDAAECAggBDAUPEwABBgMAAQ8bAAEPAQYFAAkPAQYBDwIABw8DAAMPAQYFDxMAAQYJAAMPBwABDwsAAQ8BBgUACQ8BBgEPAgAHDwMAAw8BBgUPEwABBgIAAQ8BAAEKGwgBBAUACQ8BBgEPAgAHDwMAAw8BBgUPEwABBgQAAQYhAAkPAQYQAAEGBQ8TAAEGBAABBiEACQ8BBhAAAQYFDxMAAQYEAAEGIQAJDwECEAgBBAUPEwABBgQAAQYhACAPEwABBgQAAQYhACAPEwABBgQAAQYhACAPEwABAgQIAQQhACAPOgAdDw==","v":"AwBKARAASAESAA8BAgAFAQIAMAESAA8BAgABAQMAAQECAB0BEgABARIADwEJAB0BEgABARIADwEJAB0BAQABAQIAAQECAAMBAgAEAQIAAQESAA8BCQAlAQQABAECAAEBEgAPAQkAHQEBAAEBAwADAQQABAECAAEBEgAPAQkAHwECAAEBAQAEAQIABwESAA8BCQAdAQEAAQECAAEBAQABAQIAAQECAAUBAQABARIADwEmAAMBAQABAQEAAQECAAEBAgAFAQEAAQESAAIBNAACAQEAAQEBAAcBAQABAQEAAQEBAAEBEgACATMABQEBAAIBAgADAQEAAQEBAAMBEgAiAQkABwECAAYBAQACAQYAAQEBAAEBAQABARIAAgEBAB8BCQAKAQEABAEJAAMBAQABARIAAgEBAB8BDwAGAQIAAQEJAAMBAQABARIAAgEBABMBAQABARoABAEDAAsBAQADARIAGAEaAAgBCQABAQIAAgESABgBGQAJAQkAAQEBAAMBEgAVAQEAAgEZAAIBAQAGAQkAAwEBAAEBEgAXARsACAEJAAMBAQABARIAGAEZAAIBAQAGAQkAAQEBAAEBAQABARIAFQECAAEBGQABAQIABgEJAAEBAQADARIAGAEZAAIBAQAGAQkAAQEBAAEBAQABARIAFAEBAAMBGQAJAQkAAwEBAAEBEgAYARsABwEJAAMBAQABARIAGAEbAAcBCQAFARIAFQEBAAIBGwAHAQkABQEFAAUBCAAVAQEAAgEZAAkBCQASAQUAFwEBABsBAQAGAQkAAQEBAAIBBwADAQMAAQEFAB0BAwAHAQEACwEBAAYBCQABAQEAAgEHAAMBAwABAQUAFgEBACMBCQABAQEAAgEHAAMBAwABAQUAOgEJABIBBQA6AQkAEgEFADoBCQASAQUAOgEgADoBIAA6ASAAOgEgADoBHQA=","fire":[],"ports":[[314,57,4,11,7],[316,82,28,8,18]],"doorInfo":[{"cells":[[57,4,11,7,2]],"branch":"","condition":"摆脱夜之贵妇人前"},{"cells":[[81,28,8,18,8],[82,28,8,18,8],[83,28,8,18,8]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"inlets":[{"points":[[8,18]],"sources":[[312,50,31]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[597,603],[698,701],[783,785],[791,792],[1055,1058],[1136,1137],[1225,1226],[1268,1283],[1313,1315],[1512,1513],[1692,1693],[1942,1943],[2093,2095],[2122,2123],[2213,2214],[2412,2413],[2572,2574],[2637,2662],[2691,2692],[2725,2727],[2953,2961],[507,1137],[603,783],[698,1058],[701,791],[785,1055],[792,1512],[1136,1226],[1225,1315],[1268,1628],[1283,2093],[1313,1943],[1513,1693],[1692,2412],[1942,2122],[2095,2725],[2123,2213],[2214,2574],[2413,2953],[2572,2662],[2637,2727],[2691,2961]],"seams":[],"caps":[[417,507],[2602,2692]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,417,507],[1,2602,2692]],"arrivals":[[507,507],[1628,1628]],"gates":[]}]}},
"314": {"n":"看护墓地 · 病房事件","w":23,"h":20,"g":"Sw8BCggIAQwNDwEGCA8BBg0PAQYIDwEGDQ8BBggPAQYNDwEGBgACDwEGDQ8BBgYAAQ8BAAEGDQ8BBggAAQYNDwEGCAABBg0PAQYIDwEGDQ8BAggIAQSoDw==","v":"qAAGAREABgEBAAEBDwAIAQ8ACAHXAA==","fire":[],"ports":[[313,11,6,57,5]],"doorInfo":[{"cells":[[11,6,57,5,2]],"branch":"","condition":"摆脱夜之贵妇人后"}],"falls":[],"tone":[-44,-44,-44,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[149,172]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,149,172]],"arrivals":[[172,172]],"gates":[]}]}},
"316": {"n":"克里米亚看护墓地","w":75,"h":25,"g":"qQ8BCgQIAQxFDwEGBA8BBjkPAwgJDwEGBA8BBgYPAQoLCAEMJg8DAAIPBwgBBAQPAQIGCAEECw8BAhgIAQwNDwMABQ8BAgEAAQQyDwEGDQ8DADoPAQYNDwMAOg8BBgsPCQAFDwMAAg8GAAIPAwACDwEAAg8BAAQPBAAIDwQABw8BBgwPCQADDyIAAw8MAAEPAQYMDwgABQ8iAAEPDQABDwEGDA8IAAEPAQoBCAEMAQ8ZAAUPEgABDwEGCw8JAAEKAwABDBkABQ8CAAIPAQABDwwAAQ8BBgwPCAABBgMPAQYBAAEPHgAEDwwAAQ8BBgsPCQABBgMPAQYBAAEPHgAEDwwAAQ8BBgwPCAABBgMPAQYDAAIPBgACDwMAAg8EAAQPBAAIDwQABA8CAAEPAQYLDwIIAwAECAEEAw8BAjEIAQQMDwECAwABBEYPAQIDAAEERg8BAgMAAQT/D20P","v":"qQAGAUUAAQEEAAEBOQADAQkAAQEEAAEBBgANASYAAwECAAgBBAAIAQsAGgENAAMBBQADATIAAQENAAMBOgABAQ0AAwE6AAEBCwAJAQUAAwECAAYBAgADAQIAAQECAAEBBAAEAQgABAEHAAEBDAAJAQMAIgEDAAwBAQABAQwACAEFACIBAQANAQEAAQEMAAgBAQADAQEAGQEFABIBAQABAQsAJwEFAAIBAgABAQEADAEBAAEBDAAJAQMAAgEBAB4BBAAMAQEAAQELAAoBAwACAQEAHgEEAAwBAQABAQwACQEDAAQBAgAGAQIAAwECAAQBBAAEAQgABAEEAAIBAQABAQsACgEDADMBDAAFAUYABQFGAAUB/wBtAA==","fire":[],"ports":[[312,8,19,50,32],[319,8,5,10,20],[317,27,8,10,9],[318,33,8,10,18],[318,47,8,50,18]],"doorInfo":[{"cells":[[7,19,50,32,2],[8,19,50,32,2],[9,19,50,32,2]],"branch":""},{"cells":[[7,5,10,20,8],[8,5,10,20,8],[9,5,10,20,8]],"branch":""},{"cells":[[27,8,10,9,2]],"branch":"","condition":"拉下四楼的升降棺拉杆"},{"cells":[[33,8,10,18,8]],"branch":""},{"cells":[[47,8,50,18,8]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"inlets":[{"points":[[8,18]],"sources":[[313,82,28]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[702,704],[707,709],[720,722],[779,782],[784,795],[458,1358],[704,779],[707,782],[709,784],[720,795]],"seams":[],"caps":[[383,458],[627,702],[633,708],[647,722],[1433,1358]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1433,1358],[1,383,458],[2,627,702],[3,633,708],[4,647,722]],"arrivals":[[458,458],[702,702],[708,708],[722,722],[1358,1358]],"gates":[]}]}},
"317": {"n":"看护墓地 · 升降棺","w":21,"h":22,"g":"Wg8BCgcIAQwMDwECBwABBAwPAQIBBAUPAQIBBAwPAQIBBAUPAQIBBAwPAQIBBAUPAQIBBAwPAQIBBAUAAQIBBAwPAQIBBAUAAQIBBAwPAQIBBAUAAQIBBAwPAQIBAAUIAQABBAwPAQIHAAEErg8=","v":"xQAFARAABQEQAAUB2gA=","fire":[],"ports":[[312,10,8,38,10],[316,10,8,27,9],[319,10,8,36,9],[321,10,8,25,10],[325,10,8,29,11],[310,10,8,20,6]],"doorInfo":[{"cells":[[10,8,38,10,2]],"branch":"选择一楼再开棺"},{"cells":[[10,8,27,9,2]],"branch":"选择二楼再开棺"},{"cells":[[10,8,36,9,2]],"branch":"选择三楼再开棺"},{"cells":[[10,8,25,10,2]],"branch":"选择四楼再开棺"},{"cells":[[10,8,29,11,2]],"branch":"点亮三盏灯后前往五楼"},{"cells":[[10,8,20,6,2]],"branch":"首次抵达五楼后操作楼层菜单触发"}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[10,9]],"sources":[[312,38,9],[316,27,8],[319,36,8],[321,25,9]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[178,199]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,178,199],[1,178,199],[2,178,199],[3,178,199],[4,178,199],[5,178,199]],"arrivals":[[199,199]],"gates":[]}]}},
"318": {"n":"看护墓地 · 二楼侧室","w":70,"h":20,"g":"/w+vDwIIBg8CCAEMRQ8BBhMPAQYQDwEGIA8BBhMPAQYQDwEGIA8BBhMPAQYQDwEGEg8CAAEPAwAIDwEGEw8BBgEPDgABDwEGFQ8DAAEPAQABDwEAAQ8DAAEGEw8BBgEPDAABDwEAAQ8BBhEPAQYOAAEGEw8BBgEPAQACDwEAAg8GAAEPAQABDwEGEg8OAAEGEw8BBgEPAQACDwEAAg8IAAEPAQYSDw4AAQYTDwEGAQ8BAAEPAgABDwkAAQ8BBhIPBwABDwEAAQ8BAAEPAgABBhMPAQYBDw0AAg8BBhIPBwABDwEAAQ8BAAEPAgABBhMPAQYBDw0AAg8BBhIPDgABBhMPAQYDDwgABQ8BBhEPAQIDCAEMAQABCggIAQQTDwECCAgBDAEAAQoFCAEEFQ8BBgEAAQYlDwEGAQABBhIP","v":"/wD/AMcAAwEeAA4BFwADAQEAAQEBAAEBAQADARYADAEBAAEBFAAOARYAAQECAAEBAgAGAQEAAQEUAA4BFgABAQIAAQECAAgBFAAOARYAAQEBAAIBAQAJARQABwEBAAEBAQABAQEAAgEWAA0BFQAHAQEAAQEBAAEBAQACARYADQEVAA4BGAAIARwAAQEnAAEBHQABAScAAQETAA==","fire":[],"ports":[[316,10,19,33,9],[316,50,19,47,9]],"doorInfo":[{"cells":[[10,19,33,9,2]],"branch":""},{"cells":[[50,19,47,9,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[742,15]],"/wD/AMcAAwEfAA0BFwADAQEAAQEBAAEBAQADARYADAEBAAEBFAAOARYAAQECAAEBAgAGAQEAAQEUAA4BFgABAQIAAQECAAgBFAAOARYAAQEBAAIBAQAJARQABwEBAAEBAQABAQEAAgEWAA0BFQAHAQEAAQEBAAEBAQACARYADQEVAA4BGAAIARwAAQEnAAEBHQABAScAAQETAA=="]},"guideSites":[[6,11,"二楼桌角的火种","318/39","棺内选二楼再开门。进棺口右侧较近的房间，到博士这边的桌角调查。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[846,850],[850,1270]],"seams":[],"caps":[[776,846],[1340,1270],[1380,1310]],"jumps":[],"fires":[],"sites":[[776,846]],"destinations":[[0,1340,1270],[1,1380,1310]],"arrivals":[[1270,1270],[1310,1310]],"gates":[]}]}},
"319": {"n":"克里米亚看护墓地","w":75,"h":25,"g":"6g8BCgMIAQxDDwEKAg8BBAMAAQIDCAEMPw8BBgMPAwAEDwEGBA8BCAEPBAgBDwMIBA8BCAEPAQgDDwEIAQ8BCAEPAQgBDwIIAg8CCAEPAQgBDwEIAg8BCAEPAggVDwMABA8BBgMPAQYIDwEAEQ8DAA0PAQACDwEGEQ8DAAQPAQYDDwEGAg8BABcPAQABDwEAEA8BBhEPAwAEDwEGAw8BBgMPAQAGDwEADw8BAAEPAQAQDwEGDw8FAAEPAQAUDwMACw8BAAIPDQACDwEGDg8IAAEPAQAFDwQAAg8ZAAEPAgABDwgAAg8BBg4PCgAFDwgAAg8iAAEPAQYODwoABQ8sAAEPAQYODwoAAQ8CAAIPFAACDxMAAg8BAAEPAQYQDwgAAQoDCAEMLAABDwEGEA8IAAEGAw8BBgEPAgACDwoAAQ8cAAEPAQYPDwcAAg8BBgMPAQYBDw4AAQ8cAAEPAQYODwEAAQ8GAAIPAQYDDwEGAQ8iAAIPBwABDwEGEA8GAAEPAQABBgMPAQYKDwEACw8BAAQPAQAGDwQABw8BBg0PAQIBCAEMAwABCgQIAQQDDwECLQgBBA8PAQYDAAEGRg8BBgMAAQZGDwECAwgBBNQP","v":"6gAFAUYACQFDAAMBBAABAUMAAwEEAAEBQwADAQQAAQFDAAMBBAABAUEABQEBAAEBFAADAQsAAQECAA0BEQAIAQEAAQEFAAQBAgAZAQEAAgEBAAgBEQAKAQUACAECACIBEAAKAQUALAEQAAoBBQAUAQIAEwECAAEBEgAIAQUALAESAAgBBgACAQIACgEBABwBEQAHAQgADgEBABwBEgAGAQgAIgECAAcBEgAGAREAAQELAAEBBAABAQYABAEYAAMBSAADAUgAAwH/ACEA","fire":[],"ports":[[316,10,21,8,6],[321,11,4,12,19],[317,36,8,10,9],[320,49,8,11,38],[320,62,8,43,38]],"doorInfo":[{"cells":[[9,21,8,6,2],[10,21,8,6,2],[11,21,8,6,2]],"branch":""},{"cells":[[10,4,12,19,8],[11,4,12,19,8],[12,4,12,19,8]],"branch":""},{"cells":[[36,8,10,9,2]],"branch":"","condition":"拉下四楼的升降棺拉杆"},{"cells":[[49,8,11,38,8]],"branch":""},{"cells":[[62,8,43,38,8]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[385,386],[711,712],[727,737],[787,802],[385,1510],[712,787],[724,799],[727,802]],"seams":[],"caps":[[311,386],[636,711],[649,724],[662,737],[1585,1510]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1585,1510],[1,311,386],[2,636,711],[3,649,724],[4,662,737]],"arrivals":[[386,386],[711,711],[724,724],[737,737],[1510,1510]],"gates":[]}]}},
"320": {"n":"看护墓地 · 跳台房","w":70,"h":40,"g":"BQ8BBg4PAQYRDwEGCQ8BBhoPAQYODwEGEQ8BBgkPAQYaDwEGDg8BBhEPAQYJDwEGGg8BBg4PAQYRDwEGCQ8BBhoPAQYODwEGEQ8BBgkPAQYaDwEGIA8BBgkPAQYaDwEGAQ8EABcPAQoDCAEECQ8BBhoPAQYPABAPAQIBBAkPAQYaDwEGEQAODwECAQQJDwEGGg8BBh4ADA8BBhoPAQYOAAEOAg8OAAsPAQYaDwEGAQADDwEAAQ8BAAEPBAACDwEGDQ8BDgIAAQ8BDgkPAQYaDwEGAQADDwEAAQ8BAAEPBAACDwEGDQ8BBgMAAQYJDwEGGg8BBgEADQ8BBg0PAQYDAAEGCQ8BBhoPAQYBAA0PAQYNDwEGAwABBgkPAQYaDwEGAQANDwEGDQ8BBgMAAQYJDwEGGg8BBgEADQ8BBg0PAQYDAAEGCQ8BBhoPAQYBAA0PAQYNDwEGAwABBgkPAQYaDwEGAgAMDwEGDQ8BBgMAAQYJDwEGGg8BBg4AAQYNDwEGAwABBgkPAQYaDwEGDgABBg0PAQYDAAEGCQ8BBhoPAQYOAAEGDQ8BBgMAAQYJDwEGGg8BBgMPBAAFDwIAAQYNDwEGAwABBgkPAQYaDwEGAw8EAAYPAQABBg0PAQYDAAEGCQ8BBhoPAQYDDwQABw8BBg0PAQYDAAEGCQ8BAgYIAQwTDwEGDg8BBg0PAQYDAAEGEA8BBhMPAQYODwEGDQ8BBgMAAQ8BAAEPBQABDwEABw8BBiIPAQYNDwEGAwABDwkABw8BBhcPBQAGDwEGDQ8BBhAAAg8BAAEPAQYXDwsAAQYNDwEGBwACDwYAAg8DAAEGFw8LAAEGDQ8BBgQAAg8HAAIPBQABBhMPAQYOAAEGDQ8BBgkAAg8IAAEPAQYTDwEGDgABBg0PAQYDDwEAAw8KAAEPAQABDwEGEw8BBgMPBwAEDwEGDQ8BBgMPAQABDwYAAQ8BAAMPAQABDwIAAQYXDwcABA8BBg0PAQYDAAEPBwABDwEAAw8DAAEPAQYXDwcABA8BBg0PAQYBDwIAAQ8OAAIPAQYTDwEGAw8HAAQPAQYNDwEGAQ8QAAMPAQYTDwECBAgBDAEAAQoHCA4PAQIHCAEMAQABCgoIAQQYDwEGAQABBh0PAQYBAAEGIw8BBgEAAQYdDwEGAQABBhkP","v":"/wCsAAQBQQAPATcAEQE1AB4BKAAOAQMADgEnAAEBAwABAQEAAQEBAAQBEQACAScAAQEDAAEBAQABAQEABAERAAMBJgABARwAAwEmAAEBHAADASYAAQEcAAMBJgABARwAAwEmAAEBHAADASYAAgEbAAMBJgAOAQ8AAwEmAA4BDwADASYADgEPAAMBKQAEAQUAAgEPAAMBKQAEAQYAAQEPAAMBKQAEARYAAwFDAAMBQwADAQEAAQEBAAUBAQABATkAAwEBAAkBHwAFARUAEAECAAEBGQALAQ8ABwECAAYBAgADARgACwEPAAQBAgAHAQIABQEVAA4BDwAJAQIACAEWAA4BEgABAQMACgEBAAEBGQAHARYAAQEBAAYBAQABAQMAAQEBAAIBGAAHARMAAwEBAAcBAQABAQMAAwEZAAcBFAACAQEADgEaAAcBFAAQAR0AAQEfAAEBJQABAR8AAQElAAEBHwABARoA","fire":[],"ports":[[319,11,39,49,9],[319,43,39,62,9]],"doorInfo":[{"cells":[[11,39,49,9,2]],"branch":""},{"cells":[[43,39,62,9,2]],"branch":""}],"falls":[{"k":"safe","p":[[9,24],[10,24],[11,24],[12,24]],"t":[0,0,4]}],"tone":[-14,-14,-14,0],"guideSites":[[41,26,"三楼血瀑布火种","320/126","原门返回二楼，乘棺到三楼，进偏右通往瀑布一侧的门。与从四楼过来的天使对话后，在瀑布下拾取。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[636,665],[735,736],[876,877],[1266,1267],[1337,1341],[2067,2071],[2141,2143],[636,1266],[665,735],[736,876],[877,2067],[1267,1337],[1341,1621],[1861,2141],[1971,2671],[2143,2703]],"seams":[],"caps":[[1691,1621],[2741,2671],[2773,2703]],"jumps":[[1691,1971,"safe",1621,1971]],"fires":[],"sites":[[1861,1861]],"destinations":[[0,2741,2671],[1,2773,2703]],"arrivals":[[2671,2671],[2703,2703]],"gates":[]}]}},
"321": {"n":"克里米亚看护墓地","w":75,"h":25,"g":"/w87DwEMSg8BBkMPAggBBAQPAQIBCAIPAQwDDwEKLwgBDBYPAQYDDwEGLw8BBg4PBAAEDwEGAw8BBi8PAQYODwQABA8BAgMIAQQvDwEGCg8BBgIAAQ8EAAEPAQAHDwoAAg8hAAIPAQYLDwsABQ8KAAEPDQACDxMAAQ8BAAEGCw8LAAUPGAACDwoAAg8HAAIPAQYMDwEAAg8CAAIPAwAFDxMAAg8DAAEPCwACDwcAAg8BBgwPAQACDwIAAg8DAAEKAwgBDAIAAg8DAAIPBAACDwQAAg8JAAIPBAABDwQAAg8CAAEPAQABBgsPAgABDwMAAQ8CAAIPAQYDDwEGAgACDwMAAg8EAAIPBAABDwoAAg8JAAIPAgACDwEGCw8JAAIPAQYDDwEGAgABDwQAAQ8FAAEPEAABDwoAAQ8DAAIPAQYLDwkAAg8BBgMPAQIvCAEECw8DCAEMAwABCgMIAQRCDwEGAwABBkYPAQYDAAEGRg8BAgMIAQT/Dx4P","v":"/wD/AGQABAFHAAQBRAACAQEABAEBAAEBBwAKAQIAIQEOAAsBBQAKAQEADQECABMBDgALAQUAGAECAAoBAgAHAQ8AAQECAAIBAgADAQUAEwECAAMBAQALAQIABwEPAAEBAgACAQIAAwEFAAIBAgADAQIABAECAAQBAgAJAQIABAEBAAQBAgACAQ4AAgEBAAMBAQACAQcAAgECAAMBAgAEAQIABAEBAAoBAgAJAQIAAgEOAAkBBwACAQEABAEBAAUBAQAQAQEACgEBAAMBDgAJAUYAAwFIAAMBSAADAf8AagA=","fire":[],"ports":[[322,51,9,16,38],[319,12,20,11,5],[317,25,9,10,9],[324,66,9,10,28],[358,30,9,11,23]],"doorInfo":[{"cells":[[51,9,16,38,8]],"branch":""},{"cells":[[11,20,11,5,2],[12,20,11,5,2],[13,20,11,5,2]],"branch":""},{"cells":[[25,9,10,9,2]],"branch":"","condition":"拉下四楼的升降棺拉杆"},{"cells":[[66,9,10,28,8]],"branch":""},{"cells":[[30,9,11,23,8]],"branch":""}],"falls":[],"tone":[-44,-44,-44,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[765,15]],"/wD/AGQABAFHAAQBRAACAQEABAEJAAoBAgAhAQ4ACwEFAAoBAQANAQIAEwEOAAsBBQAYAQIACgECAAcBDwABAQIAAgECAAMBBQATAQIAAwEBAAsBAgAHAQ8AAQECAAIBAgADAQUAAgECAAMBAgAEAQIABAECAAkBAgAEAQEABAECAAIBDgACAQEAAwEBAAIBBwACAQIAAwECAAQBAgAEAQEACgECAAkBAgACAQ4ACQEHAAIBAQAEAQEABQEBABABAQAKAQEAAwEOAAkBRgADAUgAAwFIAAMB/wBqAA=="]},"guideSites":[[11,7,"四楼升降棺拉杆","321/2","病房左下出门，走大厅东南的楼梯。初访遇追踪时，可一直往右上楼；也可先进北侧小屋，按「不要动」的提示等，再出门。之后从二、三楼的楼梯继续向上。"],[14,10,"兰洁莉娜首次相遇","321/22","拉杆旁找天使对话。选择「不用你救」或取消会得到祝福；选择「想被拯救」会死亡。"]],"landmarks":[[11,7,"楼层拉杆"]],"walkways":{"bands":{"0":0,"1":1,"31":1,"71":1,"100":1},"variants":[{"lines":[[611,612],[775,777],[779,782],[785,805],[809,816],[837,840],[852,854],[859,860],[880,884],[932,934],[612,1437],[765,840],[777,852],[779,854],[782,932],[785,860],[805,880],[809,884],[859,934]],"seams":[],"caps":[[536,611],[700,775],[705,780],[726,801],[741,816],[764,765],[1512,1437]],"jumps":[],"fires":[],"sites":[[536,611],[536,611],[764,765]],"destinations":[[0,726,801],[1,1512,1437],[2,700,775],[3,741,816],[4,705,780]],"arrivals":[[775,775],[780,780],[801,801],[816,816],[1437,1437]],"gates":[]},{"lines":[[611,612],[775,777],[779,782],[785,805],[809,816],[837,840],[852,854],[859,860],[880,884],[932,934],[612,1437],[765,840],[777,852],[779,854],[782,932],[785,860],[805,880],[809,884],[859,934]],"seams":[],"caps":[[536,611],[700,775],[705,780],[726,801],[741,816],[764,765],[1512,1437]],"jumps":[],"fires":[],"sites":[[536,611],[536,611],[764,765]],"destinations":[[0,726,801],[1,1512,1437],[2,700,775],[3,741,816],[4,705,780]],"arrivals":[[775,775],[780,780],[801,801],[816,816],[1437,1437]],"gates":[765]}]}},
"322": {"n":"看护墓地 · 四楼北侧房间","w":30,"h":40,"g":"Dw8PAA8PDwAKDwEKAggBDAgPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGBA8GAAEPCAAKDwEGBA8GAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGBA8GAAEPCAAKDwEGBA8GAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGBA8GAAEPCAAKDwEGBA8GAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGBA8GAAEPCAAKDwEGBA8GAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwEGAw8HAAEPCAAKDwECBAgBDAEAAQoCCAEMGA8BBgEAAQYbDwEGAQABBgwP","v":"aAAHARcABwEXAAcBFwAHARgABgEYAAYBFwAHARcABwEXAAcBGAAGARgABgEXAAcBFwAHARcABwEXAAcBFwAHARcABwEYAAYBGAAGARcABwEXAAcBFwAHARcABwEXAAcBFwAHARcABwEXAAcBGAAGARgABgEXAAcBFwAHARcABwEXAAcBFwAHARkAAQEdAAEBHQABAQ0A","fire":[],"ports":[[321,16,39,51,10]],"doorInfo":[{"cells":[[16,39,51,10,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[168,15]],"aAAHARcABwEXAAQBAQACARcABwEYAAYBGAAGARcABwEXAAcBFwAHARgABgEYAAYBFwAHARcABwEXAAcBFwAHARcABwEXAAcBGAAGARgABgEXAAcBFwAHARcABwEXAAcBFwAHARcABwEXAAcBFwAHARgABgEYAAYBFwAHARcABwEXAAcBFwAHARcABwEZAAEBHQABAR0AAQENAA=="]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[1186,1156]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1186,1156]],"arrivals":[[1156,1156]],"gates":[]}]}},
"323": {"n":"看护墓地 · 大厅侧室","w":20,"h":20,"g":"Kg8BCgMIAQ8KCAEMBA8BBgMPAQAKDwEGBA8BBg4PAQYEDwEGDg8BBgQPAQYCAAEPAwAIDwEGBA8BBgEPAgAJDwIAAQYEDwEGAwADDwMAAw8BAAEPAQYEDwEGAg8BAAYPAgABDwEAAQ8BBgQPAQYOAAEGBA8BBgIPCwABDwEGBA8BBgIAAQ8JAAIPAQYEDwEGBA8KAAEGBA8BBgIAAQ8HAAIPAgABBgQPAQYDDwUABg8BBgQPAQIFCAEMAQABCgYIAQQKDwEGAQABBhEPAQYBAAEGEQ8BBgEAAQYJDw==","v":"ewACARMAAgEJAAIBBgADAQkAAQEJAAEBBgACAQEAAQEHAA4BCAALAQoACQEMAAoBCQAHAQIAAgEJAAUBEgABARMAAQETAAEBEwABAQoA","fire":[],"ports":[[312,9,19,4,35]],"doorInfo":[{"cells":[[9,19,4,35,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[389,369]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,389,369]],"arrivals":[[369,369]],"gates":[]}]}},
"324": {"n":"看护墓地 · 四楼侧室","w":28,"h":30,"g":"Rw8BCAQPAQgFDwEACA8BAAIPAQALDwIADg8BABsPAQ4KDwEGEA8BBgcPAQACDwEGAw8BAAoPAQABDwEGAQ8IAAEPAQYQDwEGAQ8IAAsPAQABDwEIBA8BBAkAEw8GAAIPAgAUDwIAAg8CABQPBwABDwIACg8BAAEGAQABDwEAAw8KAAsPAQYQAAoPAQoBBBAADA8CAAUPBAABDwQADA8CAAYPAwABDwQADA8LAAEPBAANDwoAAQ8CAAEPAQANDw8ACg8BBgIPCwABDwEADA8BAgEMCwABDwIADQ8BBgsAAQ8EAAsPAQYJAAEPAwACDwEACw8BBgEPCQACDwEADg8BBgEPCQACDwMADA8BAgMIAQwCAAEKCQgPDwEGAgABBhgPAQIBDAEAAQYQDw==","v":"ugABARUACAEUAAgBEwAJARMABgECAAIBFAACAQIAAgEUAAcBAQACAQwAAQEBAAEBAwAKAQwAEAEMABABDAACAQUABAEBAAQBDAACAQYAAwEBAAQBDAALAQEABAENAAoBAQACAQEAAQENAA8BDQALAQEAAQEOAAsBAQACAQ4ACwEBAAQBDAAJAQEAAwECAAEBDQAJAQIAAQEQAAkBAgADAREAAgEaAAIBGwABAREA","fire":[],"ports":[[321,10,29,66,10]],"doorInfo":[{"cells":[[10,29,66,10,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"guideSites":[[17,6,"四楼房间的火种","324/17","从瀑布一侧南门退回，乘棺选四楼，沿走廊去右端的房间，调查房内北侧。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[209,214],[514,517],[186,214],[209,517],[514,794]],"seams":[],"caps":[[185,186],[822,794]],"jumps":[],"fires":[],"sites":[[185,186]],"destinations":[[0,822,794]],"arrivals":[[794,794]],"gates":[]}]}},
"325": {"n":"看护墓地 · 五楼","w":130,"h":90,"g":"GwABBAMAAQIhABsIAQwDAAEKIQgbAAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAiEAHA8DAD4PAwAwDwIABw8BAgQPAwAGDwECDQ8BABsPAgAHDwECBA8DAAYPAQINDwEAIw8BAgUPAwA4DwECBQ8DAD4PAwA+DwMAIg//AIcAGwgBDAMAAQo8CAEMAwABCiEIGwABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAiEAHA8DAD4PAwA+DwMAPg8DADEPAQIMDwMAMQ8BAgwPAwA+DwMAPg8DACIP/wCHABsIAQwDAAEKPAgBDAMAAQohCBsAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAiEAHA8DAD4PAwA+DwMAPg8DAD4PAwA+DwMAEA8BAC0PAwA+DwMAEA8BABEP/wCHABsIAQwDAAEKPAgBDAMAAQohCBsAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQIhABwPAwA+DwMAPg8DAD4PAwAxDwECDA8DADEPAQIMDwMAPg8DAD4PAwAiD/8AhwAbCAEMAwABCjwIAQwDAAEKIQgBAhoAAQQDAAECPAABBAMAAQIhAAECGgABBAMAAQI8AAEEAwABAiEAAQIaAAEEAwABAjwAAQQDAAECIQABAhoAAQQDAAECPAABBAMAAQIhAAECGgABBAMAAQI8AAEEAwABAiEAAQIaAAEEAwABAjwAAQQDAAECIQABAhoAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECPAABBAMAAQI8AAEEAwABAjwAAQQDAAECIQA=","v":"HAADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwEiAP8BhwEcAAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwEiAP8BhwEcAAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADARAAAQEtAAMBPgADARAAAQERAP8BhwEcAAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwEiAP8BhwEcAAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwE+AAMBPgADAT4AAwEiAA==","fire":[],"ports":[[326,112,53,1,19]],"doorInfo":[{"cells":[[112,53,1,19,6]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[29,11]],"sources":[[317,10,8]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1458,1459],[7020,7048],[7132,7149],[1458,7048]],"seams":[[7020,7149]],"caps":[[7002,7132]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,7002,7132]],"arrivals":[[1459,1459]],"gates":[]}]}},
"326": {"n":"战场","w":80,"h":21,"g":"/w//D/8P/w//D1oPBgAJDwUAAg8DABAPAwALDwIABA8FAAkP8AA=","v":"/wD/AP8A/wD/AFoABgEJAAUBAgADARAAAwELAAIBBAAFAQkA8AE=","fire":[],"ports":[[327,79,19,12,23]],"doorInfo":[{"cells":[[79,18,12,23,8],[79,19,12,23,8],[79,20,12,23,8]],"branch":""}],"falls":[],"tone":[34,-12,-12,0],"inlets":[{"points":[[1,19]],"sources":[[325,112,53]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1463,1475],[1498,1500],[1506,1509],[1521,1543],[1555,1560],[1565,1578],[1580,1586],[1589,1598],[1640,1645],[1463,1543],[1475,1555],[1498,1578],[1500,1580],[1506,1586],[1509,1589],[1560,1640],[1565,1645]],"seams":[],"caps":[[1599,1598]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1599,1598]],"arrivals":[[1521,1521]],"gates":[]}]}},
"327": {"n":"墓地","w":25,"h":25,"g":"lg8BAAoPAwAKDwEAAQ8FAAEPAgABDwcAAw8BAAEPAgABDwEAAg8BAAYPBwAHDwEAAQ8DAAIPAQACDwcAAQ8BAAEPAQABDwEAAQ8BAAEPAQABDwEABQ8IAAQPAQACDwIAAQ8BAAcPCAABDwEAAQ8BAAEPAQACDwIAAQ8CAAEPAQACDwgAAg8BAAEPAQABDwIAAQ8DAAQPCQAEDwEAAQ8BAAEPAQACDwEAAQ8BAAEPAQABDwcAAQ8CAAEPAQABDwMAAQ8CAAEPAQABDwEAAw8GAAMPAQACDwEAAg8DAAEPAQABDwEAAQ8BAAEPBQABDwEAAg8BAAEPBAADDwEAAQ8BAAMPBgACDwEAAQ8BAAUPAgABDwEAAQ8BAAQPBgABDwEAAQ8BAAIPAwABDwIAAQ8BAAEPAQABDwEAAQ8FAAEPAQABDwEAAQ8BAAQPAQABDwEABQ8HAAEPAQABDwEAAQ8BAAIPAgABDwMAAQ8BAAEPAQABDwgAAQ8CAAEPAwABDwMAAQ8BAAEPAgABDwgAAQ8BAAUPAQACDwEAAQ8BAAEPDQABDwEAAg8BAAEPBwADDwUAAw8HAA==","v":"oQADARUABwESAAcBEQAHAREACAESAAgBEQAIARAACQERAAcBEwAGARMABQETAAYBCgACAQgABgEKAAIBBQABAQEABQEBAAEBAQABAQgAAQEFAAcBAQABAQEAAQEHAAMBAwABAQEACAEBAAIBBQADAQEAAQEBAAIBAQAIAQEAAQEIAAEBAQABAQEADQEBAAEBAgABAQEABwEDAAUBAwAHAQ==","fire":[],"ports":[[310,12,6,20,6]],"doorInfo":[{"cells":[[12,6,20,6,2]],"branch":"","condition":"首次在墓地拾取火种"}],"falls":[],"tone":[34,-12,-12,0],"inlets":[{"points":[[12,23]],"sources":[[326,79,19]]}],"guideSites":[[12,6,"墓地的最后一枚火种","327/2","三灯亮后选五楼。循环走廊上下走过两个路口再横走，或见「右」的助言后往右出图。穿过战场，到墓地北端拾取火种。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[187,188],[163,188],[187,587]],"seams":[],"caps":[[162,163]],"jumps":[],"fires":[],"sites":[[162,163]],"destinations":[[0,162,163]],"arrivals":[[587,587]],"gates":[]}]}},
"328": {"n":"看护墓地 · 北侧走廊","w":25,"h":90,"g":"/w//D/8Pkg8BABcPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMAFg8DABYPAwAWDwMADA8JCAEMAwABCgsICQABBAMAAQIUAAEEAwABAhAAAQQEDwMABg8BAgoAAQQEDwMABg8BAgoAAQQEDwMABg8BAgkAAQQBDwgAAQ8EAAEPAQIIAAEEAQ8MAAIPAQIIAAEEAQ8MAAIPAQIIAAEEAQ8MAAIPAQIIAAEEAQ8KAAEPAQACDwECCAABBAEPDAABDwEAAQIIAAEEAQ8OAAECCQABDAEAAQ8LAAEKCgABBAsAAQ8BAAECCwAECAEMAQABCgYIEAABBAEAAQIWAAEEAQABAhYAAQQBAAEPAQIVAAEEAQABDwECFQABBAIAAQIVAAEEAgABAhUAAQQCAAECFQABBAIAAQILAA==","v":"/wD/AP8AkgABARcAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBFgADARYAAwEWAAMBEgAIAQEABAEMAAwBDQAMAQ0ADAENAAoBAQABAQ0ADAEBAAEBCwAOAQsAAQEBAAsBDAALAQEAAQERAAEBGAABARgAAQEYAAEBGAABARgAAgEXAAIBFwACARcAAgEMAA==","fire":[],"ports":[[329,11,36,15,28],[312,12,89,24,1]],"doorInfo":[{"cells":[[11,36,15,28,8]],"branch":""},{"cells":[[11,89,23,1,2],[12,89,24,1,2]],"branch":""}],"falls":[],"inlets":[{"points":[[11,36]],"sources":[[329,15,19]]}],"guideSites":[[11,81,"护士的呼唤","328/24","第四盏灯亮后，穿过大厅北侧新接通的地板和隐藏楼梯。沿走廊往北，在雾门后迎战护士的呼唤。"],[11,73,"兰洁莉娜（假天使）","328/56","要接假天使支线，战后先往南回护士的呼唤所在的长廊，再与兰洁莉娜交谈两次，可选择挑战。若留下院长且未救赎她，先用篝火或乘升降机可能触发复仇。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1835,1836],[1910,1911],[2211,2212],[911,1836],[1835,1910],[1911,2211]],"seams":[],"caps":[[2237,2212]],"jumps":[],"fires":[],"sites":[[2036,2036],[1836,1836]],"destinations":[[0,911,911],[1,2237,2212]],"arrivals":[[911,911],[2211,2211],[2212,2212]],"gates":[2061]}]},"gateNotes":[[11,82,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"329": {"n":"看护墓地 · 最深处","w":31,"h":30,"g":"uw8BAAgPAQAHDwEACA8BAGAPAQwdAAEKAQQdAAECAQQdAAECAQQOAAEPDgABAgEEHQABAgEEHQABAgEEHQABAgEEHQABAgEAAQwcAAECAgABDBkAAQoBCAQABwgBDAEAAQ4EAAEOAQABDgYAAQoBCA4AAQgBAAEMAwABAgEIAQAGCBIAAQQDAAECGgABBAMAAQIaAAEEAwABAhoAAQQDAAECGgABBAMAAQIaAAEEAwABAhoAAQQDAAECGgABBAMAAQINAA==","v":"/wA4AB0BAgAdAQIAHQECAA4BAQAOAQIAHQECAB0BAgAdAQIAHQEDABwBBAAZAQ4AAQEBAAQBAQABAQEABgETAAMBHAADARwAAwEcAAMBHAADARwAAwEcAAMBHAADARwAAwEOAA==","fire":[],"ports":[[328,15,29,11,36],[328,15,19,11,36],[330,15,9,33,92]],"doorInfo":[{"cells":[[14,29,11,36,2],[15,29,11,36,2],[16,29,11,36,2]],"branch":""},{"cells":[[15,19,11,36,2]],"branch":"","storyTransfer":true,"condition":"墓地最深处对话选择「遵从」","label":"剧情移动 → 看护墓地 · 北侧走廊"},{"cells":[[15,9,33,92,8]],"branch":"","condition":"先击败弗洛伦斯"}],"falls":[],"tone":[-14,-14,-14,0],"guideSites":[[15,19,"弗洛伦斯的相遇点","329/112","从护士的呼唤所在走廊继续往北。战胜初代医院长，持有布莱克维尔的信件时选「给她信」，可在终幕召唤她。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[325,326],[449,450],[326,450],[449,883]],"seams":[],"caps":[[294,325],[914,883]],"jumps":[],"fires":[],"sites":[[604,604]],"destinations":[[0,914,883],[1,604,604],[2,294,325]],"arrivals":[[325,325],[883,883]],"gates":[604,635]}]},"gateNotes":[[15,20,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"330": {"n":"看护墓地升降机","w":55,"h":100,"g":"FwABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQTDwECIgABBBMPAQIiAAEEEw8BAiIAAQQJDwEACQ8BAiIAAQQJDwEACQ8BAiIAAQQJDwEACQ8BAiIAAQQJDwEACQ8BAiIAAQQDDw0AAw8BAiIAAQQCDw8AAg8BAiIAAQQTAAECIgABBBMAAQIjAAMIAQwCAAEPBQABDwIAAQoDCCcAAQQLAAECKgABBAsAAQIqAAEECwABAisABAgBDAEAAQoECDAAAQQBAAECNAABBAEAAQI0AAEEAQABAjQAAQQBAAECNQABCP8AKQA=","v":"/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wC8AAEBNgABATYAAQE2AAEBMAANASkADwEmABMBJAATASgAAgEBAAUBAQACASwACwEsAAsBLAALATEAAQE2AAEBNgABATYAAQE2AAEB/wBgAA==","fire":[],"ports":[[348,33,77,44,7],[329,33,93,15,10]],"doorInfo":[{"cells":[[33,77,44,7,2]],"branch":""},{"cells":[[33,93,15,10,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[4323,5093]],"seams":[],"caps":[[4268,4323],[5148,5093]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,4268,4323],[1,5148,5093]],"arrivals":[[5093,5093]],"gates":[]}]}},
"331": {"n":"冷寂的雪道","w":30,"h":20,"g":"CAAGDwEAEg8BAAEOAQ8BCgEMAQAFDwEADw8BAAIPAQAEDwIAAQ8BAAEPAgASDwEAAQ4BAAIPAQoBDAEAAQ4EABEPAQABDwEOAg8BAgEEAQABDwEAFA8BABoPBAACDwIAAg8DAAEPAQYEAA8PAQABDwIAAg8DAAQPBwACDwEABw8KAAEPDwADDwQAAg8XAAEPGwACDx4AAQwbAAMPAQoECAEMAgABDhUAAw8BAAIPAQoBDAEPAgABDhAABQ8DAAIPAQADDwIAAQ4BAAIPBQAGDwIAAg8GAAEOAQABDwIAAQ8HAAIPAgAHDwYABg8BAAUPAQALDwIABQ8EAAMPAgACDwEABQ8BAAUPAQACDwIAAg8FAAYPAgAEDw==","v":"ugACAQIAAwECAAQBDwABAQEAAgECAAMBBAAHAQIAAQEHAAoBAQAPAQMABAECABUBAwAbAQIAHAEDABsBCQACAQEAEgEMAAIBAQAPAQ8AAgEBAAEBAgAFARMAAgEBAAcBFwABAQUAAQEdAAEBHQACAQQA","fire":[[11,7]],"ports":[[348,6,5,52,18],[332,29,11,1,21]],"doorInfo":[{"cells":[[6,5,52,18,0]],"branch":""},{"cells":[[29,8,1,21,6],[29,9,1,21,6],[29,10,1,21,6],[29,11,1,21,6],[29,12,1,21,6],[29,13,1,21,6],[29,14,1,21,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[186,187],[190,191],[247,253],[283,298],[187,247],[190,250],[253,283],[298,358]],"seams":[],"caps":[[156,186],[221,191],[359,358]],"jumps":[],"fires":[[221,191]],"sites":[],"destinations":[[0,156,186],[1,359,358]],"arrivals":[[186,186],[328,328]],"gates":[]}]}},
"332": {"n":"白之海滨","w":120,"h":25,"g":"/w//D/8P/w//D/8P/w80DwcATA8GABwPEABJDwUAAw8JAAYPGQBFDwEAAQ8PAAMPIQBDDwEAAQ8PAAMPGAACDwkAMQ8NAAMPLAACDwIAAQ8IACEPDwACDzQAAg8SABQPGgACDxsAAg8MAAIPCQACDxgACg87AAIPBAACDwYAAg8HAAIPNAACDwoAAQ8VAAIPBgACDwUAAg8LAAIPCwACDwcAAg8VAAIPBAADDwQAAg8bAA==","v":"/wD/AP8A/wD/AP8A/wA0AAcBTAAGARwAEAFJAAUBAwAJAQYAGQFFAAEBAQAPAQMAIQFDAAEBAQAPAQMAGAECAAkBMQANAQMALAECAAIBAQAIASEADwECADQBAgASARQAGgECABsBAgAMAQIACQECABgBCgA7AQIABAECAAYBAgAHAQIANAECAAoBAQAVAQIABgECAAUBAgALAQIACwECAAcBAgAVAQIABAEDAAQBAgAbAQ==","fire":[],"ports":[[331,0,22,28,10],[333,119,22,1,10]],"doorInfo":[{"cells":[[0,20,28,10,4],[0,21,28,10,4],[0,22,28,10,4],[0,23,28,10,4]],"branch":""},{"cells":[[119,20,1,10,6],[119,21,1,10,6],[119,22,1,10,6],[119,23,1,10,6],[119,24,1,10,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[2401,2443],[2563,2578],[2698,2704],[2715,2758],[2824,2835],[2401,2641],[2443,2563],[2578,2698],[2704,2824],[2715,2835]],"seams":[],"caps":[[2640,2641],[2759,2758]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,2640,2641],[1,2759,2758]],"arrivals":[[2521,2521],[2758,2758]],"gates":[]}]}},
"333": {"n":"雪崩之森","w":45,"h":25,"g":"Cg8BAAUPAQYEDwECCgACDwUABA8CABYPBAAIDwEAAg8BAAUPAQANDwIACA8DAAYPAQAFDwIAHA8DAAIPAgACDwEABg8BAA4PAgAMDwMABg8BAAYPAQAKDwcABQ8JAAYPBAADDwUABA8CAAIPAgACDwIAAQ8BAAEPCwAFDwQAAQ8BAAEPBgACDwEAAg8CAAIPBAABDwUABA8FAAEPAQABDwcAAQ8BAAIPCgACDwUAAw8DAAIPAwACDxIAAQ8NAAMPCAACDwoAAw8CAAMPJQADDy8ABA8bAAEPDAACDwIAAQ8GAAMPHwAFDwEACw8cAAcPAgACDwMAAw8FAAIPFgAKDwEAAQ8JAAIPDQACDwgAAQ8BAAcPAgAFDwEAAw8CAAIPCAALDwYABQ8BAAIPAgACDwEAAw8CAAIPBQAGDwIABg8HAAEPAQABDwIABg8BAAEPBgADDwIAAw8GAAIPBwABDwcABg8CAAUPAQADDwMAAQ8CAAYPAQAFDwEAAg8BAAUPAgAFDwEAAg8CAAIPAQABDwcAAg8CAAIPAQACDwIAAg8BAAQPAgACDwMAAQ8BAAEPAgAGDwkABg8BAAYPAQAIDwgABg8BAAMPAgAJDwEABg8CAAcPAgAFDwIABQ8BAAMPAgADDwEABQ8CAAUPAwA=","v":"FQALAQIABQEcAAQBCAABAQIAAQEdAAMBBgABAQUAAgEcAAMBBgABAQYAAQEOAAIBDAADAQYAAQEGAAEBCgAHAQUACQEGAAQBAwAFAQgAAgECAAIBAQABAQEACwEFAAQBAQABAQEABgECAAEBAgACAQIABAEBAAUBBAAFAQEAAQEBAAcBAQABAQIACgECAAUBAwADAQIAAwECABIBAQANAQMACAECAAoBAwACAQMAJQEDAC8BBAAbAQEADAEFAAYBAwAfAQUAAQELABwBCwADAQMABQECABYBCgABAQEACQECAA0BAgAIAQEAAQEHAAIBBQABAQMAAgECAAgBCwAGAQUAAQEGAAEBAwACAQIABQEGAAIBBgAHAQEAAQEBAAIBBgABAQEABgEDAAIBAwAGAQIABwEBAAcBBgACAQUAAQEDAAMBAQACAQwAAQECAAEBBQACAQUAAQEGAAEBAQAHAQ0AAQEIAAMBAQABAQEAAgEGAAkBDQABAQgACAEGAAEBAwACARAAAgEHAAIBBQACAQUAAQEDAAIBEAADAQ==","fire":[],"ports":[[332,0,11,118,22],[335,23,0,11,28],[334,25,24,9,1]],"doorInfo":[{"cells":[[0,8,118,22,4],[0,9,118,22,4],[0,10,118,22,4],[0,11,118,22,4],[0,12,118,22,4],[0,13,118,22,4]],"branch":""},{"cells":[[22,0,11,28,8],[23,0,11,28,8],[24,0,11,28,8]],"branch":""},{"cells":[[24,24,9,1,2],[25,24,9,1,2]],"branch":""}],"falls":[],"senTerrain":{"1":1,"31":1,"71":1,"100":1},"terrainVariants":{"1":[[[370,15],[499,15]],"FQALAQIABQEcAAQBCAABAQIAAQEdAAMBBgABAQUAAgEcAAMBBgABAQYAAQEOAAIBDAADAQYAAQEGAAEBCgAHAQUACQEGAAQBAwAFAQgAAgECAAIBAQABAQEACwEFAAQBAQABAQEABgECAAEBAgACAQIABAEBAAUBBAAFAQEAAQEBAAcBAQABAQIACgECAAIBAQACAQMAAwECAAMBAgASAQEADQEDAAgBAgAKAQMAAgEDACUBAwAKAQEAJAEEABsBAQAMAQUABgEDAB8BBQABAQsAHAELAAMBAwAFAQIAFgEKAAEBAQAJAQIADQECAAgBAQABAQcAAgEFAAEBAwACAQIACAELAAYBBQABAQYAAQEDAAIBAgAFAQYAAgEGAAcBAQABAQEAAgEGAAEBAQAGAQMAAgEDAAYBAgAHAQEABwEGAAIBBQABAQMAAwEBAAIBDAABAQIAAQEFAAIBBQABAQYAAQEBAAcBDQABAQgAAwEBAAEBAQACAQYACQENAAEBCAAIAQYAAQEDAAIBEAACAQcAAgEFAAIBBQABAQMAAgEQAAMB"]},"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[67,68],[241,248],[451,466],[473,474],[1059,1060],[67,247],[241,466],[248,473],[451,496],[474,1059]],"seams":[],"caps":[[23,68],[495,496],[1105,1060]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,495,496],[1,23,68],[2,1105,1060]],"arrivals":[[68,68],[451,451],[1059,1059]],"gates":[]}]}},
"334": {"n":"独角兽之森","w":25,"h":40,"g":"Ag8CAAIPBgACDwIAAg8CAAEPAQABDwEABw8GAAYPAQACDwEAAQ8CAAYPBgAGDwgABQ8HAAUPAgAFDwIAAQ8BAAEPCQABDwEAAQ8BAAMPAgACDw8AAQ8DAAgPEQAIDwEABQ8IAAMPAQAHDwEAAw8LAAEPAwABDwEAAQ8BAAIPBgACDwcAAQ8GAAMPFgACDwMAAw8DAAIPBgADDwEAAg8GAAIPBgAIDwEAAg8FAAIPEAADDwUAAQ8CAAQPCgABDwEAAQ8BAAIPBwACDwUAAg8FAAEPAQACDwMAAw8IAAIPBwADDwIAAw8IAAMPAwACDwEAAQ8BAAEPAgADDwgAAQ8BAAEPAgACDwQAAQ8CAAMPCgABDwIABQ8UAAUPFQAEDw8ABA8DAAMPDwAEDwQAAg8BAAQPAwADDwwAAQ8CAAQPAwADDwoABQ8HAAMPCgAFDwgAAg8KAAUPBwABDwwAAQ8BAAMPEQACDwEABQ8UAAUPAgACDxcAAg8QAAUPFAADDxUAAg8GAAcPAQACDwcAAw8FAAQPAQABDwcABw8CAAIPBgABDwUABg8BAAIPAgACDwkAAg8JAAIPAQADDwgAAg8KAA==","v":"BgAGARMABgETAAYBDQABAQUABwEMAAIBAQABAQEACQEDAAEBBwAPAQEAAwEIABEBCAABAQUACAEDAAEBBwABAQMACwEBAAMBAQABAQQABgECAAcBAQAGAQMAFgECAAMBAwADAQIABgEDAAEBAwAFAQIABgEIAAEBAwAEAQIAEAEDAAUBAQACAQQACgEBAAEBAQABAQIABwECAAUBAgAFAQEAAQECAAMBAwAIAQIABwEDAAIBAwAIAQMAAwECAAEBAQABAQEAAgEDAAgBAQABAQEAAgEDAAMBAQACAQMACgEBAAIBBQAUAQUAFQEEAA8BBAADAQMADwEEAAQBAgABAQQAAwEDAAwBAQACAQQAAwEDAAoBBQAHAQMACgEFAAgBAgAKAQUABwEBAAwBBQARAQIAAQEFABQBBQACAQIAFwECABABBQAUAQMAFQEDAAUBBwABAQIABwEDAAUBBAABAQEABwEHAAIBAgAGAQEABQEGAAEBAgACAQIACQECAAkBAgABAQMACAECAAoB","fire":[],"ports":[[333,9,0,24,23],[338,24,31,1,11]],"doorInfo":[{"cells":[[6,0,24,23,8],[7,0,24,23,8],[8,0,24,23,8],[9,0,24,23,8],[10,0,24,23,8],[11,0,24,23,8]],"branch":""},{"cells":[[24,31,1,11,6]],"branch":"","condition":"莱登线大齿轮挡路，决斗场击败尤妮丝后解开"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[34,36],[86,87],[112,113],[138,139],[164,165],[215,216],[266,271],[546,547],[797,798],[36,86],[87,112],[113,138],[139,164],[165,215],[216,266],[271,546],[547,797]],"seams":[],"caps":[[9,34],[799,798]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,9,34],[1,799,798]],"arrivals":[[34,34],[798,798]],"gates":[797]}]},"gateNotes":[[23,31,"大齿轮 · 疯狂山脉入口","选择莱登（狮子）阵营时会挡住入口。推进至决斗场击败尤妮丝后解开。",[351,12,19]]]},
"335": {"n":"狮子之砦","w":35,"h":30,"g":"DA8CABAPAQACDwIAAg8BAAMPAQAFDwIAEA8BABAPAgAMDwIAAg8BABAPAgAQDwIAAw8CAAUPAQACDw4AAQIBBAQPAwABDwEABw8JAAEOBwABAgEEBA8FAAcPCQABBgcAAQIBBAEPAQABDwMADw8EAAEGBwABAgEEBQACDwIADA8CAAIPAQYHAAECAQQFABQPAQYHAAECAQQCABcPAQYHAAECAQQFDwEAEw8BAgEIAQwCAAEKAggBAAEEAg8FAAEPAQATDwIABw8HABMPAgAIDwEAFQ8KAAIPAQACDwIAAg8HAAoPCAAKDwMAAw8EAAUPBwAWDwEAAw8JAAcPAQAIDwQAAQ8BAAIPDgAEDwIAAQ8BAAEPCAABDw8AAg8LAAUPEQABDwEABQ8CAAUPAgACDwEAAg8PAAIPAgACDwEAAg8CAAYPDgACDwIABg8BAAoPCAACDwEAAg8FAAYPAQAEDwEABQ8IAAIPAQACDwYABQ8CAAMPAgABDwEAAQ8CAAIIAQwDAAEKCggCAAEPAQABDwQAAQ8BAAoPAwAgDwMAIA8DACAPAwAWDw==","v":"DAACASEAAgEhAAIBIQACARwAAQECAA4BEgAJAQEABwESAAkBAQAHARcABAEBAAcBFwACAQMABwEcAAcBHAAHAR4AAgEhAAIBIQACAR4ACgEaAAgBGQAHARoACQEQAAQBAQABAQIADgEKAAcBAQAPAQwAAQEFABEBEgABAQIADwERAA4BAgACAREACAECAAEBAgAFAREACAECAAEBAgAGAQ8AFQETAAMBIAADASAAAwEgAAMBFgA=","fire":[],"ports":[[333,11,29,23,1],[337,13,0,12,18]],"doorInfo":[{"cells":[[10,29,23,1,2],[11,29,23,1,2],[12,29,23,1,2]],"branch":""},{"cells":[[12,0,12,18,8],[13,0,12,18,8]],"branch":"","condition":"尤妮丝线大齿轮挡路，决斗场击败莱登后解开"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[153,159],[507,509],[576,577],[608,611],[641,643],[48,153],[159,509],[507,577],[576,611],[608,643],[641,991]],"seams":[],"caps":[[13,48],[1026,991]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1026,991],[1,13,48]],"arrivals":[[48,48],[991,991]],"gates":[157]}]},"gateNotes":[[12,3,"大齿轮 · 雪原入口","选择尤妮丝（独角兽）阵营时会挡住入口。推进至决斗场击败莱登后解开。",[351,12,19]]]},
"336": {"n":"雪原 · 大雪原","w":100,"h":500,"g":"LwEHAC4BLw8HAF0PBwAuD/8A/wD/AP8A/wALAAEP/wD/AP8A/wBvAAEP/wD/AP8A/wD/AP8A/wD/AJQAAQ+eAAEPXwACD/8A/wD/AP8A/wD/AOkAAg//AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ACUAAQ//ABIAAw//AP8A/wD/AP8A/wDTAAIP/wD/AP8A/wD/AP8A/wD/AP8AoAACD2IAAg9iAAIPYAABDwEAAg9dAAIPAQABDwIAAQ9dAAIPAQABD2AAAg8GAAIPWQABDwEAAQ8CAAEPAwACD1sAAQ8CAAEPAwACD1sAAQ8CAAEPAQABDwEAAg8CAAEPXQABDwUAAQ9YAAMPAgABDwUAAQ9YAAQPBgACD1gABA9hAAMPogABDyMAAg//AP8A/wD/AP8A/wD/AKgAAQ//AP8AlQACD2EAAQ8BAAEPYQABDwEAAQ//AP8A/wD/AP8A/wCXAAEP5wABD/8A/wD/AP8AiAABD/8A/wD/AP8A/wDwAAIP/wD/AP8ASwAHDyEAAg86AAgPWwAKD1oAAg8FAAMPWgACDwYAAg9jAAEPWgACDwcAAQ9aAAIPBwABD1oAAg8CAAMPXQACDwIAAw9hAAMP/wD/AP8A/wD/APkAAg//AP8A/wAyAAMP/wC/AAIPYgACD/8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AxQADD5wAAQ9jAAEP/wD/AP8A/wD/AP8AEAABD9MAAQ9bAAQPXwAGD14AAw8BAAMPXAAEDwEAAQ8BAAEPBAABD1YAAw8CAAUPWQAMD1gADQ9XAAEPAQAHDwEAAQ8BAAEPVwAND1YADg9WAAEPAQAGDwIABA9WAAEPAQAGD1wAAQ8BAA0PUQABDwMAAQ8BAAsPAQABD1UADQ8BAAEPVwAND1cACg8BAAIPFgABD0AAAQ8BAAcPAQACD1gACw9dAAIPAgACD1kAAQ8BAAEPAwABDwEAAg9gAAIPBgABD/8A/wD/ABQAAQ9YAAEPYwABD2AAAQ8CAAEPYAABDwIAAQ9gAAEPAQACD2IAAg9iAAIP/wD/AGwAAQ//AP8AIgACD2IAAg9fAAEPBgABD1wAAQ8FAAIPXAACDwQAAg9cAAIPYgACD2cAAg9iAAIP/wD/AP8A/wD/AH0AAQ//AP8A/wD/AP8A/wD/AP8A/wAfAAEP/wD/AP8A/wD/AP8A/wD/AP8AogACD/8A/wD/AP8A/wD/AP8A/wD/AH0AAQIIAAEEWgABAggAAQRaAAECCAABBFkAAQoKAAEMVwABCgwAAQxVAAEKDgABDFMAAQoQAAEMUgABAhAAAQRSAAECEAABBCoAKAgBDBAAAQoqCA==","v":"ZAEvAAcBXQAHAS4A/wH/Af8B/wH/AQsBAQD/Af8B/wH/AW8BAQD/Af8B/wH/Af8B/wH/Af8BlAEBAJ4BAQBfAQIA/wH/Af8B/wH/Af8B6QECAP8B/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af8BJQEBAP8BEgEDAP8B/wH/Af8B/wH/AdMBAgD/Af8B/wH/Af8B/wH/Af8B/wGgAQIAYgECAGIBAgBgAQEAAQECAF0BAgABAQEAAgEBAF0BAgABAQEAYAECAAYBAgBZAQEAAQEBAAIBAQADAQIAWwEBAAIBAQADAQIAWwEBAAIBAQABAQEAAQECAAIBAQBdAQEABQEBAFgBAwACAQEABQEBAFgBBAAGAQIAWAEEAGEBAwCiAQEAIwECAP8B/wH/Af8B/wH/Af8BqAEBAP8B/wGVAQIAYQEBAAEBAQBhAQEAAQEBAP8B/wH/Af8B/wH/AZcBAQDnAQEA/wH/Af8B/wGIAQEA/wH/Af8B/wH/AfABAgD/Af8B/wFLAQcAIQECADoBCABbAQoAWgECAAUBAwBaAQIABgECAGMBAQBaAQIABwEBAFoBAgAHAQEAWgECAAIBAwBdAQIAAgEDAGEBAwD/Af8B/wH/Af8B+QECAP8B/wH/ATIBAwD/Ab8BAgBiAQIA/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af8B/wHFAQMAnAEBAGMBAQD/Af8B/wH/Af8B/wEQAQEA0wEBAFsBBABfAQYAXgEHAFwBCAAEAQEAVgEKAFkBDABYAQ0AVwENAFcBDQBWAQ4AVgEIAAIBBABWAQgAXAEPAFEBAQADAQ8AVQEPAFcBDQBXAQ0AFgEBAEABDABYAQsAXQEGAFkBAQABAQEAAwEEAGABAgAGAQEA/wH/Af8BFAEBAFgBAQBjAQEAYAEBAAIBAQBgAQEAAgEBAGABAQABAQIAYgECAGIBAgD/Af8BbAEBAP8B/wEiAQIAYgECAF8BAQAGAQEAXAEBAAUBAgBcAQIABAECAFwBAgBiAQIAZwECAGIBAgD/Af8B/wH/Af8BfQEBAP8B/wH/Af8B/wH/Af8B/wH/AR8BAQD/Af8B/wH/Af8B/wH/Af8B/wGiAQIA/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af8B2AEpABABKwA=","fire":[],"ports":[[337,49,499,12,1],[343,50,0,19,38],[341,34,199,10,17]],"doorInfo":[{"cells":[[41,499,12,1,0],[42,499,12,1,0],[43,499,12,1,0],[44,499,12,1,0],[45,499,12,1,0],[46,499,12,1,0],[47,499,12,1,0],[48,499,12,1,0],[49,499,12,1,0],[50,499,12,1,0],[51,499,12,1,0],[52,499,12,1,0],[53,499,12,1,0],[54,499,12,1,0],[55,499,12,1,0],[56,499,12,1,0]],"branch":""},{"cells":[[47,0,19,38,8],[48,0,19,38,8],[49,0,19,38,8],[50,0,19,38,8],[51,0,19,38,8],[52,0,19,38,8],[53,0,19,38,8]],"branch":""},{"cells":[[34,199,10,17,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[148,150],[20034,20048],[49848,49849],[148,49848]],"seams":[],"caps":[[50,150],[19934,20034],[49949,49849]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,49949,49849],[1,50,150],[2,19934,20034]],"arrivals":[[150,150],[20034,20034],[49848,49848]],"gates":[]}]}},
"337": {"n":"雪原 · 入口","w":24,"h":20,"g":"RwABDxkAAQ8SAAEPBwABD4wAAQ8UAAEPVwABDxMAAQ8DAAEPBAABDwcAAQ8GAAEPAwABDxMAAQ8DAAEPEwABDwMAAQ8HAAEPAQA=","v":"RwEBABkBAQASAQEABwEBAIwBAQAUAQEAVwEBABMBAQADAQEABAEBAAcBAQAGAQEAAwEBABMBAQADAQEAEwEBAAMBAQAHAQEAAQE=","fire":[],"ports":[[335,12,19,13,1],[336,12,0,48,498]],"doorInfo":[{"cells":[[11,19,13,1,2],[12,19,13,1,2],[13,19,13,1,2]],"branch":""},{"cells":[[8,0,48,498,8],[9,0,48,498,8],[10,0,48,498,8],[11,0,48,498,8],[12,0,48,498,8],[13,0,48,498,8],[14,0,48,498,8],[15,0,48,498,8],[16,0,48,498,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[36,444]],"seams":[],"caps":[[12,36],[468,444]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,468,444],[1,12,36]],"arrivals":[[36,36],[444,444]],"gates":[]}]}},
"338": {"n":"疯狂山脉","w":25,"h":20,"g":"BAASDwcAEg8FABQPBQAUDwIAAQ8CAA4PAQAFDwIABw8BAAEPDgAFDxQABQ8UAAMPEwACDwEAAw8DAAIPEQABDxcAAg8TAAEPAwABDwIAAQ8UAAIPAQACDxIAAQ8BAAcPDAAEDwIABw8FAAIPBwACDwEAAg8CAAQPCAANDwEAAw8HAA0PAQABDwEAAg8FAAEPAQAKDwEAAQ8BAAEPAgACDwIAAQ8CAAsPAQABDwEAAQ8DAA==","v":"dAABAQ4AAQEBAA4BBQAUAQUAFAEDABMBAgABAQMAAwECABEBAwAVAQQAEQEBAAMBBAAUAQUAEgEBAAEBBwAMAQQAAgEHAAUBAgAHAQIAAQEIAAgBEQAHARIABQEBAAEBEgACAQEAAgESAA==","fire":[],"ports":[[334,0,11,23,31],[340,16,4,7,101]],"doorInfo":[{"cells":[[0,8,23,31,4],[0,9,23,31,4],[0,10,23,31,4],[0,11,23,31,4],[0,12,23,31,4],[0,13,23,31,4]],"branch":""},{"cells":[[16,4,7,101,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[133,141],[152,158],[201,202],[133,158],[152,202],[201,276]],"seams":[],"caps":[[116,141],[275,276]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,275,276],[1,116,141]],"arrivals":[[141,141],[276,276]],"gates":[]}]}},
"339": {"n":"白之门","w":35,"h":20,"g":"BQ8RAAEGAg8EAAsPAQ4OAAIPAQIBCAEMBA8BCgEMCQ8CAAMPBAADDwMAAg8DAAQPAQIBBAQPAggCDwEIAQwBBgMPBAADDwEGAQoBCAIPAQgBDAEGBA8BAgEECg8BBgMPBAADDwEGCw8BAgEEDg8EAB8PBAAfDwQAHw8EABcPAgACDwEAAw8EAAMPAQACDwEAAw8HAAcPAQAFDwwAAQ8MAAgPAQABDwwAAQ8MAAQPAQABDwEAAw8KAAEPDgAEDwEAAw8BAAIPCQABDw4ACQ8BAAEPCQABDw4AAQ8BAAkPBAAUDwoAAQ8EAAEPHQABDwQAAQ8dAAEPBAABDx0AAQ8EAAEPFAA=","v":"BQARARIADwEUAAIBAwAEAQMAAwEVAAEBAwAEAQMAAQEXAAEBAwAEAQMAAQEbAAQBHwAEAR8ABAEfAAQBHwAEAQMAAQECAAEBAwAHAQ0ADAEBAAwBCgAMAQEADAEKAAoBAQAOAQsACQEBAA4BCwAJAQEADgELAAQBHwAEAR8ABAEfAAQBHwAEARUA","fire":[],"ports":[[342,12,19,22,1],[347,12,0,14,88],[345,33,9,6,48]],"doorInfo":[{"cells":[[10,19,22,1,2],[11,19,22,1,2],[12,19,22,1,2],[13,19,22,1,2]],"branch":""},{"cells":[[10,0,14,88,8],[11,0,14,88,8],[12,0,14,88,8],[13,0,14,88,8]],"branch":"","condition":"正门未被毁时可直行（尤妮丝线落雷毁门后改走右侧暗门）"},{"cells":[[33,9,6,48,8]],"branch":"","condition":"面朝上调查右侧隐藏入口，显现后再进（尤妮丝线必经）"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[46,47],[372,383],[396,405],[440,442],[641,642],[46,641],[372,442],[405,440]],"seams":[],"caps":[[12,47],[348,383],[677,642]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,677,642],[1,12,47],[2,348,383]],"arrivals":[[46,46],[383,383],[641,641]],"gates":[]}]}},
"340": {"n":"疯狂山脉 · 山体","w":120,"h":110,"g":"/w//D/8P/w9yDwEAdg8DAHUPAwB1DwMAHg8BAFYPAwAdDwMAVQ8DAB4PAwBUDwMAHw8DAFMPAwAgDwIAUw8DACAPAwBSDwMAIA8DAFIPAwAgDwQAUQ8DACAPBABPDwcAHg8DAE8PCQAdDwEAUQ8JABwPAgBRDwYAAg8BABwPAgBRDwgAHg8BAFEPCAAeDwIAPQ8bAB8PAgA5DwYADg8KACAPAQA5DwIAGg8CACAPAQA4DwMAGg8CACAPAQA3DwMAHA8BACAPAgA2DwIAHQ8BACAPAgA2DwIAHQ8BACAPAQA3DwIAHQ8BACAPAQAPDwMAJQ8CABwPAwAeDwIADw8DACQPAwAcDwYAGg8CABAPAwAfDwgAHA8GABkPAgAGDwYABQ8BABsPDgAeDwsAEg8BAAcPBgAFDwEAGQ8RACcPCwAIDwEACA8BAAIPBQACDwEAGA8TADAPAwAGDwEACA8BAAIPAQADDwEAAg8BABgPEwAxDwQAAw8CAAQPBwAEDwIAAQ8BABcPFQAyDxEABQ8FABUPFgA/DwMABg8FABUPFgA/DwMABQ8EABYPFwA/DwMABw8CABYPFwA/DwMABw8CABYPFwA/DwMABg8CABYPFwBADwMABg8CABYPFgBBDwMABQ8DABYPFQBBDwwAFw8TAEEPCwAaDxEAQg8DAAUPBwAWDxAAQw8CAAUPCgAVDw4ARA8CAAUPAwAFDwIAFQ8NAEQPAwAHDwEABQ8CABYPCgBGDwMABw8BAAUPAgAYDwUAJg8FAB4PAwAHDwEABQ8CAEMPAgACDwIAHQ8DAAUPAwAFDwIAQw8BAAQPEAAODwMABQ8DAAUPAwBBDwIACQ8FAAQPCgAGDwMABQ8DAAUPBABADwEAGg8EAAQPBgADDwMASQ8BAB0PAgADDwwASQ8BAB4PDgBLDwEAIw8HAE0PAQAjDwcATQ8CACIPAgABDwMATw8CACEPBQBQDwIAIg8DAFEPAwB1DwQAdQ8DAHUPAgB2DwIAdw8EAHQPAwB1DwUAdA8DAHUPBAB0DwQAdA8DAHUPAwB1DwIAdQ8EAHQPAwB1DwIAdQ8DAHQPAwB1DwIAdQ8DAHUPAgB1DwIAdg8CAHUPAwBxDwcAbg8IAG8PAQABDwcAbg8IAEsPEQARDwgAAQ8BAEsPFgALDwoATQ8EAAEPAQAMDwYABw8IAAEPAQBQDwEAFA8SAFEPAQAfDwIAAQ8CAHUPAgD/D/8P/w8gDw==","v":"/wD/AP8A/wByAAEBdgADAXUAAwF1AAMBHgABAVYAAwEdAAMBVQADAR4AAwFUAAMBHwADAVMAAwEgAAIBUwADASAAAwFSAAMBIAADAVIAAwEgAAQBUQADASAABAFPAAcBHgADAU8ACQEdAAEBUQAJARwAAgFRAAYBAgABARwAAgFRAAgBHgABAVEACAEeAAIBPQAbAR8AAgE5AAYBDgAKASAAAQE5AAIBGgACASAAAQE4AAMBGgACASAAAQE3AAMBHAABASAAAgE2AAIBHQABASAAAgE2AAIBHQABASAAAQE3AAIBHQABASAAAQEPAAMBJQACARwAAwEeAAIBDwADASQAAwEcAAYBGgACARAAAwEfAAgBHAAGARkAAgEGAAYBBQABARsADgEeAAsBEgABAQcABgEFAAEBGQARAScACwEIAAEBCAABAQIABQECAAEBGAATATAAAwEGAAEBCAABAQIAAQEDAAEBAgABARgAEwExAAQBAwACAQQABwEEAAIBAQABARcAFQEyABEBBQAFARUAFgE/AAMBBgAFARUAFgE/AAMBBQAEARYAFwE/AAMBBwACARYAFwE/AAMBBwACARYAFwE/AAMBBgACARYAFwFAAAMBBgACARYAFgFBAAMBBQADARYAFQFBAAwBFwATAUEACwEaABEBQgADAQUABwEWABABQwACAQUACgEVAA4BRAACAQUAAwEFAAIBFQANAUQAAwEHAAEBBQACARYACgFGAAMBBwABAQUAAgEYAAUBJgAFAR4AAwEHAAEBBQACAUMAAgECAAIBHQADAQUAAwEFAAIBQwABAQQAEAEOAAMBBQADAQUAAwFBAAIBCQAFAQQACgEGAAMBBQADAQUABAFAAAEBGgAEAQQABgEDAAMBSQABAR0AAgEDAAwBSQABAR4ADgFLAAEBIwAHAU0AAQEjAAcBTQACASIAAgEBAAMBTwACASEABQFQAAIBIgADAVEAAwF1AAQBdQADAXUAAgF2AAIBdwAEAXQAAwF1AAUBdAADAXUABAF0AAQBdAADAXUAAwF1AAIBdQAEAXQAAwF1AAIBdQADAXQAAwF1AAIBdQADAXUAAgF1AAIBdgACAXUAAwFxAAcBbgAIAW8AAQEBAAcBbgAIAUsAEQERAAgBAQABAUsAFgELAAoBTQAEAQEAAQEMAAYBBwAIAQEAAQFQAAEBFAASAVEAAQEfAAIBAQACAXUAAgH/AP8A/wAgAA==","fire":[],"ports":[[338,7,102,16,5],[343,54,9,2,9]],"doorInfo":[{"cells":[[7,102,16,5,2]],"branch":""},{"cells":[[54,9,2,9,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1254,1255],[3055,3057],[4257,4258],[4378,4381],[4621,4628],[4748,4758],[4878,4880],[5000,5002],[5122,5134],[6093,6094],[6212,6213],[6691,6692],[6896,6900],[7020,7021],[7141,7156],[7255,7256],[7276,7284],[7404,7405],[7410,7411],[7525,7526],[7646,7650],[7975,7976],[8096,8097],[8337,8338],[8938,8939],[10018,10019],[10377,10378],[10496,10497],[10735,10736],[10974,10975],[11213,11214],[11329,11333],[11447,11449],[11684,11687],[11801,11804],[11887,11907],[11919,11921],[12027,12029],[12037,12039],[12149,12157],[1255,3055],[3057,4257],[4258,4378],[4381,4621],[4628,4748],[4758,4878],[4880,5000],[5002,5122],[5134,6094],[6093,6213],[6212,6692],[6691,7411],[6896,7256],[6900,7020],[7021,7141],[7156,7276],[7255,7975],[7284,7404],[7405,7525],[7410,7650],[7526,7646],[7976,8096],[8097,8337],[8338,8938],[8939,10019],[10018,10378],[10377,10497],[10496,10736],[10735,10975],[10974,11214],[11213,11333],[11329,11449],[11447,11687],[11684,11804],[11801,11921],[11887,12127],[11907,12027],[11919,12039],[12029,12149],[12037,12157]],"seams":[],"caps":[[1134,1254],[12247,12127]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,12247,12127],[1,1134,1254]],"arrivals":[[1254,1254],[12127,12127]],"gates":[4621]}]}},
"341": {"n":"雪洞","w":21,"h":19,"g":"cQAFDw0AAw8FAAMPCQACDwkAAg8HAAIPCwACDwYAAQ8NAAIPBAACDw4AAQ8EAAEPDwABDwQAAQ8PAAEPBAABDw8AAQ8EAAIPDQABDwYAAg8LAAIPBwACDwkAAg8JAAQPAwAEDwwAAg8DAAEPCAA=","v":"hgAFAQ4ACQELAAsBCQANAQgADgEGAA8BBgAPAQYADwEHAA0BCQALAQsACQEPAAMBEgADAQkA","fire":[],"ports":[[336,10,18,34,200]],"doorInfo":[{"cells":[[9,18,34,200,2],[10,18,34,200,2],[11,18,34,200,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[388,367]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,388,367]],"arrivals":[[367,367]],"gates":[]}]}},
"342": {"n":"吊桥","w":40,"h":90,"g":"EQEBBQkAAQMMARIPCQAfDwkAHw8JAB8PCQAfDwkADg8IAAQPFwAHDwQABg8UABUPEQAXDwwAAQ8EABgPAwACDwUAAg8DABsPAgABDwUAAQ8DAB8PBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUAIw8FACMPBQAjDwUADw8DCAEMEA8FAA8PBAABDA8PBQAPDwUAAQwODwUADw8FAAEEDg8FAA8PAgEDAAEFDg8FABEPAwAPDwUAEQ8DAA8PBQARDwMADw8FABEPAwAODwcAEA8DAAwPAQABDwcAAQ8BAA4PAwALDwIAAg8FAAIPAQAODwMACg8BAAEPDAAGDwMABA8DAAEIAQwIDw0ABg8EAAQPBQABDAUPEgALDxgAAQ8FAAoPAQAeAQEFAw8DAA==","v":"EgAJAR8ACQEfAAkBHwAJAR8ACQEfAAkBGgAXAREAFAEVABEBFwAMAQEABAEYAAMBAgAFAQIAAwEbAAIBAQAFAQEAAwEfAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFASMABQEjAAUBIwAFAQ8ABAEQAAUBDwAFAQ8ABQEPAAYBDgAFAQ8ABgEOAAUBDwAGAQ4ABQERAAMBDwAFAREAAwEPAAUBEQADAQ8ABQERAAMBDgAHARAAAwEMAAEBAQAHAQEAAQEOAAMBCwACAQIABQECAAEBDgADAQoAAQEBAAwBDQAFAQgADQEOAAYBBQASAQsAGAEBAAUBCgAgAQYA","fire":[],"ports":[[344,0,76,28,14],[339,22,0,11,18]],"doorInfo":[{"cells":[[0,74,28,14,4],[0,75,28,14,4],[0,76,28,14,4],[0,77,28,14,4],[0,78,28,14,4]],"branch":""},{"cells":[[18,0,11,18,8],[19,0,11,18,8],[20,0,11,18,8],[21,0,11,18,8],[22,0,11,18,8],[23,0,11,18,8],[24,0,11,18,8],[25,0,11,18,8],[26,0,11,18,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[60,62],[3041,3044],[3417,3420],[3444,3446],[3455,3457],[3486,3487],[3493,3495],[3527,3533],[60,3420],[3044,3444],[3417,3457],[3446,3486],[3455,3495],[3487,3527],[3493,3533]],"seams":[],"caps":[[22,62],[3040,3041]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,3040,3041],[1,22,62]],"arrivals":[[62,62],[3041,3041]],"gates":[]}]}},
"343": {"n":"无风之谷 · 分岔","w":45,"h":40,"g":"Xg8BDCwPAQQrDwEAAQQpDwIAAQ8BBCgPAQADAQEFKA8BBAQPAQwnDwEEAQ8BAAEPAgACCAEMIg8BCgEIAQQsAAEEBQACAQEFIg8BAwEBAQQEAAEEJw8BBAQAAQQnDwEEBAABBCcPAQQEAAEEJw8BBAQAAQUnDwEEAwABBCgPAQQBDwIAAQQoDwEEAQ8CAAEEKA8BBAMAAQQoDwEEAwABBCgPAQQDAAEEKA8BBAEAAQ8BAAEEKA8BBAMAAQQoDwEEAwABBCgPAQQDAAEEKA8BBAEPAgABBCgPAQQDAAEEKA8BBAMAAQQoDwEEAwABBCgPAQQDAAEEEA8BChcIAQQEABAIAQMBAAEPAwABDxEAAQQBDAUAAQoJCAEMAwABDwECAgACDwUAAg8EAAIPBQACBAEMAwABCgoAAQQEAAECAQ8VAAMEAwgCAAEPCAABBAQAAQIEAAIPEAADBAEIAQwBAAEPAgACDwYAAQQEAAECAQACDwMAAg8EAAIPAgACDwEAAg8BAAMEAgABDAYAAg8DAAEEAwABDwECDgACDwYAAwQBDwIABggBDAQAAQQEAAECAwACDwMABA8KAAMECQABBAQAAQQEAAECEQACDwMAAwQCAAIPAgACDwEAAQQBAAMPAQQEAAECBgACDwwAAg8=","v":"/wBBAAEBKQABAQEABQEiAAIBAQAsAQEACAEiAAIBAQAFASgABQEoAAUBKAAFASgABQEoAAQBKgADASoAAwEpAAQBKQAEASkABAEpAAEBAQACASkABAEpAAQBKQAEASoAAwEpAAQBKQAEASkABAEpAAQBKQAUARoABQELAAMBGwADAQwABAEpAAQBKQAEASkAAwEqAAQBKQAEASkABAEXAA==","fire":[[20,34]],"ports":[[340,2,8,54,10],[344,44,9,1,14],[336,20,39,50,1]],"doorInfo":[{"cells":[[2,8,54,10,2]],"branch":"","condition":"莱登线大齿轮挡路，决斗场击败尤妮丝后解开"},{"cells":[[44,8,1,14,6],[44,9,1,14,6],[44,10,1,14,6]],"branch":""},{"cells":[[18,39,50,1,2],[19,39,50,1,2],[20,39,50,1,2],[21,39,50,1,2]],"branch":"","condition":"尤妮丝线大齿轮挡路，决斗场击败莱登后解开"}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[407,448],[1399,1414],[1504,1505],[1729,1730],[409,1399],[1414,1729]],"seams":[],"caps":[[362,407],[449,448],[1550,1505],[1775,1730]],"jumps":[],"fires":[[1550,1505]],"sites":[],"destinations":[[0,362,407],[1,449,448],[2,1775,1730]],"arrivals":[[407,407],[448,448],[1729,1729]],"gates":[]}]},"gateNotes":[[2,9,"大齿轮 · 疯狂山脉入口","选择莱登（狮子）阵营时会挡住入口。推进至白之城下街北部的决斗场击败尤妮丝后解开。",[351,12,19]],[19,38,"大齿轮 · 雪原入口","选择尤妮丝（独角兽）阵营时会挡住入口。推进至白之城下街北部的决斗场击败莱登后解开。",[351,12,19]]]},
"344": {"n":"无风之谷 · 吊桥前","w":30,"h":23,"g":"/w9PDxgAAQwEDxoAAQwCAAEMAQI6AAEFAQMZAAEFBA8BAxcBAQW1Dw==","v":"/wBPABkBBAB1AQQAGQG1AA==","fire":[],"ports":[[343,0,14,43,9],[342,29,14,1,76]],"doorInfo":[{"cells":[[0,13,43,9,4],[0,14,43,9,4],[0,15,43,9,4]],"branch":""},{"cells":[[29,13,1,76,6],[29,14,1,76,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[421,448]],"seams":[],"caps":[[420,421],[449,448]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,420,421],[1,449,448]],"arrivals":[[421,421],[448,448]],"gates":[423]}]},"gateNotes":[[3,14,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"345": {"n":"白之城下街 · 暗道","w":21,"h":50,"g":"Xw8BCgUIAQwODwEGBQ8BBg4PAQYFDwEGDg8BBgUPAQYODwEGAQ8CAAIPAQYODwEGBQABBg4PAQYCDwIAAQ8BBg4PAQIBCAEMAQABCgEIAQQQDwEGAQABBhIPAQYBAAEGEg8BBgEAAQYKDwEKBwgBBAEAAQIBCAEMAw8FCAEEAw8BAAQPAQACDwEGDA8BAAQPAQACDwEGCg8CAAIPAQABDwMAAQ8BBgMPBAABDwsAAQ8BBgMPAQwDAAEPCwABDwEGAw8BAAMIAQwMAAEGBw8BBgsAAQ8BBgcPAQYBDwkAAg8BBgcPAQYCDwEAAQ8FAAMPAQYHDwECBAgBDAIAAQoECAEEDA8BBgIAAQYRDwEGAgABBhEPAQYCAAEGEQ8BBgIAAQYRDwEGAgABBhEPAQYCAAEGEQ8BBgIAAQYRDwEGAgABBhEPAQYCAAEGDA8BCgQIAQQCAAECAggBDAkPAQYFDwIAAw8BBgkPAQYFDwIAAw8BBgcPAQoBCAEEBQ8DAAIPAQYHDwEGBg8EAAIPAQYHDwEGAg8JAAEPAQYHDwEGCwABDwEGBw8BBgsAAQ8BBgcPAQYLAAEPAQYHDwEGCQADDwEGBw8BBgkAAw8BBgcPAQICCAEMAQABCgcIAQQKDwEGAQABBhIPAQYBAAEGEg8BBgEAAQYNDw==","v":"tQACARIABQESAAIBEwABARQAAQEUAAEBFAABARQAAQEUAAEBFAABAQ0AAgECAAEBAQADAQUABAEBAAsBBgADAQEACwEKAAwBCQALAQsACQENAAEBAQAFAREAAgETAAIBEwACARMAAgETAAIBEwACARMAAgETAAIBEwACARMAAgETAAIBEwACARMAAgETAAMBEQAEAQ0ACQEKAAsBCgALAQoACwEKAAkBDAAJAQ8AAQEUAAEBFAABARQAAQEOAA==","fire":[],"ports":[[339,6,49,33,10],[409,0,19,33,82]],"doorInfo":[{"cells":[[6,49,33,10,2]],"branch":""},{"cells":[[0,19,33,82,4]],"branch":"","mechanism":"hiddenLadder"}],"falls":[],"tone":[-14,-14,-14,0],"controls":[[14,8,"hiddenLadder"]],"guideSites":[[14,8,"暗道上端拉杆","345/2","沿白之门走到最右侧，面朝上调查隐藏入口（显现后再进），进暗道后往北先处理噩梦灵再拉杆。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[391,392],[400,412],[828,829],[846,849],[182,392],[391,412],[409,829],[828,849],[846,1014]],"seams":[],"caps":[[399,400],[1035,1014]],"jumps":[],"fires":[],"sites":[[182,182],[182,182]],"destinations":[[0,1035,1014],[1,399,400]],"arrivals":[[400,400],[1014,1014]],"gates":[182,403]}]}},
"346": {"n":"白之城下街 · 支线通道（白之庭／圣堂）","w":23,"h":50,"g":"Xw8BChAIAQwFDwEGEA8BBgUPAQYQDwEGBQ8BBhAAAQYFDwEGEAABAgIIAw8BBhAABg8BBgIAAQoJCAEMAwAGDwEGAgABBgkPAQYGAAMPAQYCAAEGCQ8BAgYIAw8BBgIAAQYTDwEGAgABBhMPAQYCAAEGEw8BBgIAAQYTDwEGAgABBhMPAQYCAAEGEA8DCAEEAgABAg0IAQwGDwIADg8BBgYPAgAODwEGAg8UAAEGAg8UAAEGAg8SCAEMAQABBhMPAQYBDwEAAQYTDwEGAQ8BAAEGEw8BBgIAAQYTDwEGAgABBhMPAQYCAAEGBQ8BCg0IAQQCAAEGBQ8BBg4PAgABBgUPAQYODwIAAQYFDwEGEAABBgUPAQYQAAEGBQ8BBgIAAQoNCAEEBQ8BBgIAAQYTDwEGAgABBhMPAQYCAAEGEw8BBgIAAQIICAEMCg8BBgIAAQYHDwEAAQYKDwEGAgAJDwEGCg8BBgIAAg8CAAIPAgABDwEGCg8BBgsAAQYKDwEGCwABBgoPAQYKAAEPAQYKDwEGCQACDwEGCg8BBggAAw8BBgoPAQICCAEMAQABCgYIAQQNDwEGAQABBg4P","v":"pQAQAQcAEAEHABABBwACAQsAAwEHAAIBCwAGAQQAAgEVAAIBFQACARUAAgEVAAIBFQACARUAAgEVAAIBFQACARUAAgERABQBAwAUARYAAQEWAAEBFgABARUAAgEVAAIBFQACARUAAgEVAAIBFQACAQcAEAEHABABBwACARUAAgEVAAIBFQACARUAAgEVAAIBFQACARUAAgECAAIBAgACAQ0ACwEMAAsBDAAKAQ0ACQEOAAgBEgABARYAAQEPAA==","fire":[],"ports":[[359,9,7,11,23],[350,7,49,16,7],[409,22,11,2,57],[410,0,23,30,98]],"doorInfo":[{"cells":[[9,7,11,23,8]],"branch":"","condition":"面朝上调查暗门，显现后再朝上调查一次进入"},{"cells":[[7,49,16,7,2]],"branch":"","condition":"需先用万能钥匙打开通道南侧的锁门"},{"cells":[[22,11,2,57,6]],"branch":""},{"cells":[[0,22,30,98,2],[0,23,30,98,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[165,180],[272,274],[507,525],[639,640],[764,777],[994,996],[165,510],[180,272],[507,530],[525,640],[639,777],[764,994],[996,1111]],"seams":[],"caps":[[275,274],[529,530],[1134,1111]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,170,170],[1,1134,1111],[2,275,274],[3,529,530]],"arrivals":[[170,170],[274,274],[507,507],[1111,1111]],"gates":[617]}]},"gateNotes":[[19,26,"锁门 · 万能钥匙","门锁着时，带万能钥匙到门前调查。"]]},
"347": {"n":"白之城下街 · 地面","w":35,"h":90,"g":"Dw8DACAPAwAgDwMAIA8DACAPAwAgDwMAIA8DACAPAwAgDwMAIA8DACAPAwAgDwMAFA8dAAYPHQAGDx0ABg8dAAMPAgABDx0AAw8CAAEPHQADDwIAAQ8dAAQPAQABDx0ABg8dAAYPHQAGDx0ABg8dAAMPDwABDwEAAQ8QAAEPDQABDwUAAQ8OAAEPIgACDyEAAg8DAAEPEgABDwcAAQ8CAAIPGgABDwYAAg8HAAEPBQABDxMAAg8BAAEPDwABDwgAAQ8GAAIPCAABDw0AAQ8JAAMPIAALDwUABw8MAAMPBQAWDwMABw8DABUPBQAEDwEAAQ8EABQPBQAFDwQAFg8DAAcPAwAWDwMABw8DABYPAwAHDwMAFg8DAAEPAQAFDwMABA8CAAoPAgAEDwMAAQ8BAAUPAwAEDwIACg8CAAQPAwABDwEABQ8DAAQPAgAKDwIABA8DAAEPAQAFDwMABA8CAAoPAgAEDwMAAQ8BAAYPAQACDwIAAQ8GAAIPBgAFDwEAAg8BAAIPBgABDwIAAQ8FAAEPAgABDwUABA8DAAEPAQACDwYABA8LAAMPBwABDwEAAg8VAAQPBgABDwEAAg8aAAMPAgABDwEABA8UAAgPAQABDwEACA8HAAYPAwAIDwEAAQ8BAAgPBwAHDwIABQ8BAAQPAQAIDwUAAQ8BAAcPAgAEDwEAAQ8BAA0PBgAHDwIAFA8GAAYPAwAVDwIACg8CABUPAgAKDwIAFQ8CAAoPAwADDwMADg8CAAkPCwAKDwsACg8GAAMPEAAKDwEAAg8DAAMPEAAKDwEAAg8DAAMPAwABDwEAAg8CAAIPBQAVDwMAAg8CAAIPBQAQDwMADQ8DABYPAQAJDwMABA8BAAEPAQAPDwEACQ8DAA0PAwAGDwEACQ8DAA0PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEABw8HAAIPAQAIDwMABg8IAAEPBQABDwgAAw8DAAkPGgADDwIABQ8GAAEPAQABDwQABA8DAAIPAwADDwIABA8HAAEPAQABDwQABA8DAAIPAwADDwMAAw8WAAEPAwADDwIABw8LAAIPBQABDwQABw8DAAIPCwACDwUAAQ8HAAIPAwAEDwsABA8BAAIPCAACDwMABQ8JAAUPCwACDwMAAg8CAAEPCQABDwIAAg8KAAgPAgABDwkAAQ8CABQPAgABDwkAAQ8CABQPAgABDwkAAQ8CABQPAgABDwkAAQ8CAA0P","v":"DwADASAAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBFAAdAQYAHQEGAB0BBgAdAQMAAgEBAB0BAwACAQEAHQEDAAIBAQAdAQQAAQEBAB0BBgAdAQYAHQEGAB0BBgAdAQMADwEBAAEBAQAQAQEADQEBAAUBAQAOAQEAIgECACEBAgADAQEAEgEBAAcBAQACAQIAGgEBAAYBAgAHAQEABQEBABMBAgABAQEADwEBAAgBAQAGAQIACAEBAA0BAQAJAQMAIAELAAUBBwAMAQMABQEWAAMBBwADARUABQEGAAQBFAAFAQUABAEWAAMBBwADARYAAwEHAAMBFgADAQcAAwEWAAMBBwADAQQAAgEKAAIBBAADAQcAAwEEAAIBCgACAQQAAwEHAAMBBAACAQoAAgEEAAMBBwADAQQAAgEKAAIBBAADAQgAAQEFAAYBAgAGAQUAAQEFAAYBBAAFAQEAAgEBAAUBBAADAQQABgEEAAsBAwAHAQQAFQEEAAYBBAAaAQMAAgEGABQBCAABAQoABwEGAAMBCAABAQoABwEHAAIBEwAFAQEAAQEHAAIBFAAGAQcAAgEUAAYBBgADARUAAgEKAAIBFQACAQoAAgEVAAIBCgADAQMAAwEOAAIBCQALAQoACwEKAAYBAwAQAQoAAQECAAMBAwAQAQoAAQECAAMBAwADAQEAAQECAAIBAgAFARUAAwECAAIBAgAFASAAAwEWAAEBCQADARYAAQEJAAMBDQADAQYAAQEJAAMBDQADAQYAAQEKAAEBDgADAQYAAQEKAAEBDgADAQYAAQEKAAEBDgADAQYAAQEKAAEBDgADAQYAAQEKAAEBDgADAQYAAQEHAAcBAgABAQgAAwEGAAgBAQAFAQEACAEDAAMBCQAaAQoABgEBAAEBAQAEAQQAAwECAAMBCQAHAQEAAQEBAAQBBAADAQIAAwEJABYBAQADAQwACwECAAUBAQAEAQwACwECAAUBAQAHAQkACwEEAAEBAgAIAQoACQEFAAsBCgAJAQUACgELAAkBGgAJARoACQEaAAkBEAA=","fire":[[8,78]],"ports":[[349,0,25,33,23],[349,0,49,33,70],[351,16,0,12,23],[409,13,46,16,40],[339,14,89,11,1],[410,0,17,33,14]],"doorInfo":[{"cells":[[0,24,33,23,4],[0,25,33,23,4],[0,26,33,23,4]],"branch":""},{"cells":[[0,47,33,70,4],[0,48,33,70,4],[0,49,33,70,4],[0,50,33,70,4]],"branch":""},{"cells":[[15,0,12,23,8],[16,0,12,23,8],[17,0,12,23,8]],"branch":""},{"cells":[[13,46,16,40,2]],"branch":"","condition":"面朝上调查楼梯口上屋顶"},{"cells":[[10,89,11,1,2],[11,89,11,1,2],[12,89,11,1,2],[13,89,11,1,2],[14,89,11,1,2],[15,89,11,1,2],[16,89,11,1,2],[17,89,11,1,2],[18,89,11,1,2]],"branch":""},{"cells":[[0,16,33,14,4],[0,17,33,14,4],[0,18,33,14,4]],"branch":""}],"falls":[{"k":"safe","p":[[1,19]],"t":[0,0,5],"push":true}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[876,887],[922,939],[1620,1624],[1673,1674],[1694,1700],[1705,1708],[1716,1725],[1770,1775],[2144,2149],[2703,2709],[51,926],[596,666],[841,876],[887,922],[939,1674],[1620,1725],[1624,1694],[1673,1708],[1700,1770],[1705,1775],[1724,2144],[2149,3094]],"seams":[],"caps":[[16,51],[595,596],[875,876],[1715,1716],[2738,2703],[3129,3094]],"jumps":[[666,841,"safe",666,841]],"fires":[[2738,2703]],"sites":[],"destinations":[[0,875,876],[1,1715,1716],[2,16,51],[3,1623,1623],[4,3129,3094],[5,595,596]],"arrivals":[[51,51],[596,596],[876,876],[1623,1623],[1716,1716],[3094,3094]],"gates":[1254]}]},"gateNotes":[[29,35,"墓地回街区的捷径","先经屋顶或西侧地面进入墓地，从墓地南边拉杆处开启这道栅门。",[347,32,32]],[32,32,"墓地南侧拉杆","拉下后，左下方的栅门打开，墓地与南侧街道之间即可走地面。",[347,29,35]]]},
"348": {"n":"远隔的牢狱","w":80,"h":20,"g":"/gABBAUPAQYFDwEGBQ8BBgUPAQICAAEEBQ8BBgIAAQ8CAAECKAABBAUPAQYFDwEGBQ8BBgUPAQICAAEEBQ8BBgIAAw8BAigAAQQFDwEGBQ8BBgUPAQYFDwECAgABBAUPAQYBDwEAAw8BAigAAQQCDwIAAQ8BBgQAAQ8BBgEPAwABDwEGAQ8CAAIPAQICAAEEAQABDwEAAQ8BAAEGAQ8BAAEPAgABAigAAQQBDwQAAQYFAAEGBQABBgQAAQ8BAgIAAQQBDwIAAg8BBgQAAQ8BAigAAQQBDwQAAQYEAAEPAQYFAAEGBAABDwECAgABBAUAAQYBDwMAAQ8BAigAAQQBDwQAAQYFAAEGBQABBgUAAQICAAEEAwACDwEGAQABDwIAAQ8BAigAAQQFAAEPBQABDwUAAQ8FAAQPBQABDwUAAQIoAAEEAg8BAAUPAQAFDwEABQ8BAAgPAQAGDwEAAQ8BAigAAQQYAAIPDAABAigAAQQCDyQAAQIpACQIAQwBAAECTQABBAEGAQJNAAEEAQABAk0AAQQBAAECTQABBAEAAQJNAAEEAQABAhoA","v":"/wEFAAEBBQABAQUAAQEFAAQBBQADAQEALAEFAAEBBQABAQUAAQEFAAQBBQADAQMAKgEFAAEBBQABAQUAAQEFAAQBBQABAQEAAQEDACoBAgACAQEABQEBAAEBAQADAQEAAQEBAAIBAgAEAQIAAQECAAEBAQABAQEALAEBABUBAQAEAQEAAgECAAUBAQAqAQEACQEBAAsBAQAKAQEAAwEBACoBAQAdAQIAAgEBAAIBAQAvAQEABQEBAAUBAQAFAQQABQEBAC8BAgABAQUAAQEFAAEBBQABAQgAAQEGAAEBAQBCAQIANgECAP8B/wEhAQ==","fire":[],"ports":[[331,52,19,6,6]],"doorInfo":[{"cells":[[52,19,6,6,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"inlets":[{"points":[[44,7]],"sources":[[330,33,77]]}],"landmarks":[[49,6,"右侧牢房"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[609,611],[1004,1012],[529,609],[604,1004],[611,1011],[1012,1492]],"seams":[],"caps":[[1572,1492]],"jumps":[],"fires":[],"sites":[[529,529]],"destinations":[[0,1572,1492]],"arrivals":[[604,604],[1492,1492]],"gates":[529,924,931]}]}},
"349": {"n":"白之城下街 · 西侧地面","w":35,"h":110,"g":"/w//DzwPBgAdDwYAHQ8GAB0PBgA6DwIABQ8BAAcPEAADDwQABA8EAAQPEAADDwQAAw8GAAMPAQABDw4ADQ8CAAQPAQABDw4ADg8CAAMPAQABDwUAEw8GAAMPBwATDwYAAQ8BAAEPAQABDwUAEw8GAAEPAQABDwEAAQ8FABMPBgABDwEAAQ8BAAEPBQAVDwIAAw8BAAEPBwATDwYAAw8HABIPEQAMDwEAAQ8CAAIPAQABDw8ACg8DAAEPFQALDwIAAw8JAAEPAQABDwcAAw8GAAMPAQAGDwYAAw8IABIPBAAgDwMAEA8BAA8PAwAQDwEADw8DABgPAQAHDwMAFw8CAAcPAwAUDwEAAQ8DAAYPAwAZDwEAAw8CAAEPCAAUDwEAAg8JAAIPBwAODwIAAQ8JAAIPAgADDwEAEA8BAAEPBAADDwUABQ8BAA8PAQABDwMABA8DAAkPAQANDwEAAg8CAAsPAQASDwEAAQ8EAAEPAQAHDwEAAQ8BABEPAQAEDwEAAQ8CABoPAQABDwQAAQ8CABoPAQAEDwEAAQ8CABoPAQABDwoAAw8DAAMPAQANDwEABQ8QAAUPBAAEDwEABg8PAAUPBAADDwIABg8GAAMPBgAFDwQAAw8CAAYPAwAHDwUACw8BABIPAwABDwEACw8BAAkPAgAHDwUACw8DAAYPAQAJDwUAFA8BAAkPBQAXDwwACQ8BAA0PAgAGDwIADA8BAAwPAgAGDwIAGQ8CAAYPAgAZDwIABg8CAB8PBwABDwcAFA8PABQPDwAUDw8AFA8DAAMPCQAUDwUAHg8FAB4PBAAfDwQAHw8EAB8PBAAEDwIAAg8DABUPAgAODwEAAw8DAAYPAQAFDwIAGw8BAAUPAgAODwcACw8EAA0PFgACDwEACg8PAAMPBwAKDwMAAg8FAAEPAQAHDwMAAg8BAAcPAQAEDwEAAg8HAAgPBQA8DwEAAQ8BAG0PAQAiDwEABg8BABsPAQAFDwEAAQ8BABoPAQAdDwIAAw8BAB0PAgAsDwEAGg8CAGsPAgBNDwIAAg8BAAIPAgACDwUAAw8CAAQPAQACDwEAAg8CAAIPAgACDwEAAg8CAAIPBQADDwIABA8BAAIPAQACDwIAjg8=","v":"/wD/AOwAAQEHABABCwAEAQQAEAEKAAYBAwABAQEADgENAAIBBAABAQEADgEOAAIBAwABAQEABQETAAYBAwAHARMABgEDAAEBAQAFARMABgEDAAEBAQAFARMABgEDAAEBAQAFARUAAgEFAAcBEwAGAQMABwESABEBDgACAQIAAQEBAA8BDgAVARAACQEBAAEBAQAHARMABgEDAAgBEgAEASAAAwEgAAMBIAADASAAAwEgAAMBHwADAR0AAgEBAAgBFwAJAQIABwERAAkBAgACAQMAAQESAAQBAwAFARcAAwEEAAMBGgACASAABAEBAAEBIAABAQEAAgEcAAQBAQACAR8AAQEBAAIBHAAKAQMAAwEDAAEBEwAQARQADwEUAAYBAwAGARQAAwEHAAUBHgADAQEAAQEeAAUBHgAFAR4ABQEXAAwBFwACAQYAAgEZAAIBBgACARkAAgEGAAIBGQACAQYAAgEfAAcBAQAHARQADwEUAA8BFAAPARQAAwEDAAkBFAAFAR4ABQEeAAQBHwAEAR8ABAEfAAQBIAACASEAAgEhAAIBDgAHAQsABAENABYBAgABAQoADwEDAAcBCgADAQIABQEBAAEBBwADAQIAAQEMAAEBAgAHAQgABQH/AP8A/wAwAA==","fire":[],"ports":[[347,34,23,1,25],[347,34,70,1,49]],"doorInfo":[{"cells":[[34,21,1,25,6],[34,22,1,25,6],[34,23,1,25,6],[34,24,1,25,6]],"branch":""},{"cells":[[34,68,1,49,6],[34,69,1,49,6],[34,70,1,49,6],[34,71,1,49,6],[34,72,1,49,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[826,838],[929,931],[1131,1139],[1515,1516],[1584,1585],[1618,1619],[1758,1759],[1899,1905],[1940,1948],[2403,2406],[2441,2448],[826,931],[929,1139],[1131,1516],[1515,1585],[1584,1619],[1618,1758],[1759,1899],[1905,1940],[1948,2403],[2406,2441],[2448,2483]],"seams":[],"caps":[[839,838],[2484,2483]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,839,838],[1,2484,2483]],"arrivals":[[838,838],[2483,2483]],"gates":[]}]}},
"350": {"n":"白之庭","w":26,"h":45,"g":"NA8LCAEMCw8BCgIICQABDwIACw8BAgEPCAACDwMACw8BAg4ABA8BAAYPAQILAAEBAQAFDwEABg8BAgMAAQ8CAAEPBAAEDwYAAQ8DAAECCQABAQEAAg8JAAEPAgABAgkAAg8NAAEKAQABDwcAAw8GAAEKBggCAAEPBwABDwcAAQoNAAEPAgABBAcAAQoDAAIPBQACDwUAAQQEAAIPAQABAgMAAQ8NAAEEAQ8GAAECEgABDAUAAQoIAAEPCwABDAMAAQoQAAEPBAABBAMAAQITAAEPAQABBAMAAQIWAAEMAgABAhcAAQwBAAECBAABDxIAAQQBAAECAQABDxUAAQQBAAECAQ8LAAEPBQABDwMAAQ8BBAEAAQIRAAEPAgABDwIAAQUBAAECFAACAQEAAQ8BAAEDAwABDxAABA8BAAEPAQABAQ0AAQ8DAAQPAgADDwYAAQ8JAAIPBgADDw4AAg8JAAIPDQABDwsAAQ8MAAEEDQABDwcAAQ8DAAEFDQABDwsAAQ8OAAEPCQACDw4AAQ8JAAEPAQABDw4AAQIHAAEEAgABDw0AAQoEAAEPAwABBA8AAQoDAAIPBQABDAEPDAABDwECCwABDAEPBgACDwIAAg8BAgsAAQQCDwUAAg8CAAEPAQoNAAEMAg8DAAIPAwABCgkAAQ8BAAIPAgABCAEMBQABCgIIAQACDw8ABQgjAAEPBQA=","v":"kgABARkAAQEWAAYBAQADAQ4ACQEBAAIBDAANAQ0ABgESAAcBEgAHARMABAECAAEBFAAGARQABQEWAAMBFwADARcAAwEYAAIBGQABARkAAQEZAAEBGQABARkAAQEZAAEBGQABARgAAgEVAAYBEwAJARAACwEOAA0BDQANAQ0ADgEMAA4BCwABAQEADgEJAAIBAQANAQoADwENAAwBDwAGAQIAAgERAAUBAgACARIAAwECAAMBEgAFAUMA","fire":[],"ports":[[346,16,6,7,48]],"doorInfo":[{"cells":[[16,6,7,48,8]],"branch":""}],"falls":[],"guideSites":[[10,26,"黑骑士琳达梅尔","350/6","从圣堂南门沿西侧屋顶南段返回支线通道，在东南侧用万能钥匙开锁门，南下到底进白之庭，穿雾门迎战黑骑士琳达梅尔。"]],"landmarks":[[10,26,"雾门后 · 黑骑士琳达梅尔"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[195,198],[220,221],[374,376],[195,221],[220,376],[374,686]],"seams":[],"caps":[[172,198]],"jumps":[],"fires":[],"sites":[[686,686],[686,686]],"destinations":[[0,172,198]],"arrivals":[[198,198]],"gates":[660]}]},"gateNotes":[[10,25,"雾门","面朝雾门调查，选择进入，然后继续向前。"]]},
"351": {"n":"决斗场","w":25,"h":25,"g":"JA8DABYPAwALDwEECg8DAAoPAQIBBAUPAQACDwEAAQ8DAAEPAQACDwEABQ8BAgEEBA8PAAQPAQIBBAQPDwAEDwECAQQEDw8ABA8BAgEEBA8PAAQPAQIBBAQPDwAEDwECAQQEDw8ABA8BAgEEBA8PAAQPAQIBBAQPDwAEDwECAQQEDw8ABA8BAgEEBA8PAAQPAQIBBAQPDwAEDwECAQQEDw8ABA8BAgEEBA8PAAQPAQIBBAQPDwAEDwECBQ8PABEPAQAXDwMAFg8DABYPAwAWDwMACw8=","v":"JAADARYAAwEWAAMBEQABAQIAAQEBAAMBAQABAQIAAQELAA8BCgAPAQoADwEKAA8BCgAPAQoADwEKAA8BCgAPAQoADwEKAA8BCgAPAQoADwEKAA8BCgAPAQoADwERAAEBFwADARYAAwEWAAMBFgADAQsA","fire":[],"ports":[[347,12,24,16,1],[352,12,1,12,38]],"doorInfo":[{"cells":[[11,24,16,1,2],[12,24,16,1,2],[13,24,16,1,2]],"branch":""},{"cells":[[11,1,12,38,8],[12,1,12,38,8],[13,1,12,38,8]],"branch":""}],"falls":[],"landmarks":[[12,19,"决斗场 · 莱登／尤妮丝（解开阵营大齿轮）"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[62,587]],"seams":[],"caps":[[37,62],[612,587]],"jumps":[],"fires":[],"sites":[[487,487]],"destinations":[[0,612,587],[1,37,62]],"arrivals":[[62,62],[587,587]],"gates":[]}]}},
"352": {"n":"白之城下街 · 北端","w":25,"h":40,"g":"GQ8BAAIPAQACDwEACw8BAAIPAQACDwIAAg8BAAIPAQALDwEAAg8BAAIPAQAlDwEAFA8CAAIPAQACDwIAEA8JAAkPBQABDwsAAQ8FAAcPDQAHDwYAAQ8JAAEPBgACDwUABQ8DAAUPBQACDwQABg8DAAYPBAACDwcAAw8DAAMPBwACDwoAAQ8BAAEPCgACDwEAAQ8TAAEPAQACDwgAAg8DAAIPCAACDwgAAg8DAAIPCAADDxUABA8EAAMPBwADDwQAAw8XAAkPCQARDwcAEQ8JABAPCQAQDwIAAQ8DAAEPAgAQDwkAEA8JAAwPAQADDwkAAw8BAAgPAQAEDwcABA8BAAYPAQABDwEAAQ8BAAEPCQABDwEAAQ8BAAEPAQAKDwkAEA8CAAEPAwABDwIAEA8JABAPCQAQDwkAEQ8HABEPCQAQDwkAEA8CAAIPAQACDwIAFA8BAAwP","v":"cAABARQAAgECAAEBAgACARAACQEPAAsBDQANAQcABgEBAAkBAQAGAQIABQEFAAMBBQAFAQIABAEGAAMBBgAEAQIABwEDAAMBAwAHAQIACgEBAAEBAQAKAQIAAQEBABMBAQABAQIACAECAAMBAgAIAQIACAECAAMBAgAIAQMAFQEEAAQBAwAHAQMABAEDABcBCQAJAREABwERAAkBEAAJARAAAgEBAAMBAQACARAACQEQAAkBEAAJAREABwERAAkBEAAJARAAAgEBAAMBAQACARAACQEQAAkBEAAJAREABwERAAkBEAAJARAAAgECAAEBAgACARQAAQEMAA==","fire":[],"ports":[[351,12,39,12,2],[353,12,4,23,108]],"doorInfo":[{"cells":[[12,39,12,2,2]],"branch":""},{"cells":[[12,4,23,108,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[137,962]],"seams":[],"caps":[[112,137],[987,962]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,987,962],[1,112,137]],"arrivals":[[137,137],[962,962]],"gates":[]}]}},
"353": {"n":"冬之钟 · 大厅","w":60,"h":110,"g":"/w//D8IPAQALDwEAdg8BADEPCwAxDwsAMQ8BAAEPAwABDwMAAQ8BADEPCgAyDwoAMw8KADIPCQAzDwkAMg8LAAQPHgACCAEPAQALDwsABA8DAAEPHQABCBAPAQAKDwEABA82AAECBQACCBcPJgABCBkPGQAHDzUACw8dAAEEBA8BAgEAAQQMDwECJwABBAQPAQIBAAEEAQ8BAgkAAQ8BAicAAQQEDwECAgABDwECAQABDwIAAQ8CAAEPAQABDxEAAQoFCAEMEQACDwEAAQ8BAgIAAQ8BAgkAAw8BCgUIAQwCDwECAQABBAMPAQIFAAEEAQ8BAAYPAQIBAAEEAw8BCgEIAQwBDwMAAQICAAEPAQIJAAMPAQIBAAQPAQQCDwECAQABBAECAg8BAgUAAQQBDwEAAQoCCAEMAg8BAgEAAQQCDwEKAQIBAAEEAQ8DAAECAgABDwECCQABDwECAQgBAgEABA8BBAIPAQIBAAEEAQICAAECBQABBAEPAQABAgIAAQQCDwECAQABBAIPAgIBAAEEAQ8DAAECAgABDwsAAQIBAAECBQABBAIAAQIBAAEEAQICAAECAg8BAAIPAQQBDwEAAQICAAEEAgABAgEAAQQCAAECBA8DAAECAgABDwsAAQIBAAMPAQADDwUAAQIBBAEHAQIFAAEEAgABAgIAAQQCAAECAQABBAIAAQIEDwMAAQICAAwPAQIBAAMPAQADDwUAAQICAAUPAQIBBAIAAQICAAEEBwABAgQPAwABAg0AAQ8BAgEAAw8BAAIPAQQFAAgPAQIBBAIABA8HAAECAQABCgEIAQwSAAECBwABBAUACA8BAgEEAgAEDwcAAg8BAgEAAQQDAAQPAQIBAAEECA8BAgcAAQQBDwECAQABBAkPAQIBBAIAAQoBCAEMAQ8HAAECAQgBAgEAAQQDAAIPAQIBDwECAQABBAEPAQIGAAoPAQIBAAEEAQ8BCgEIAQwBDwEAAw8BAgEEAQABCgIAAQQBDwcAAQIEDwECAQABBAIPAQIBDwMAAQ8BAgEAAQ8CAAEPAQAJDwEAAQIBAAEEAQABAgEAAQQCAAMPAQIBBAEAAQICAAEECAABAgQPBAABDwECAQ8DAAEPAQIGAAYPAQACDwEAAQIBAAEEAQABAgEAAQQFAAECAQQBAAECAgABBAgAAQIBAAMPBQABAgEPAwABDwECDgADDwEAAg8BAgEAAQQFAAECAQQBAAQPCAAFDwUAAQIBDwMAAQ8VAAQPAQADDwECAQQBAAIPAQoCCAEMBgAFDwUAAQIBDwMAAQ8VAAMPCQABDwECAgABBAIPAQAEDwEKAwgBDAQAAQIBDwMACA8FCAEMCAADDwgAAQMBAQECAgABBAIPAQADDwEAAQ8DAAEEBAABAgEPCgABDwUAAQQIDwECAQABBA4PCwABBwEPAQIBAAEEAQABDxEAAggGDwECAQABBA4PBwABAgIAAQ8BBAEPAwAEDwECAQABBAYPCQABCAQPAQIBAAEEAQ8BAAEPAQIFAAUPBwABAgMAAQQBDwMABA8BAgEAAQQIDwEAAg8BBAEPBgABDwECAQABBAMAAQIFAAEPAQICAAEEBwABAgMAAQQEAAEEAw8BAgEAAQQLAAEEBQ8QAAQPBwABAgMAAQQEAAEEAw8OAAEEAQoDCAEEEAAEDwcABQ8FAAMPDgABBAECAwABBAkACw8HAAUPBgABDwYACg8BAgMAAQQBAgEEFA8CAAUPAQAEDwEAAg8BAAEPBwACDwEABg8BAgMAAQQBAgEEIQAZDy0AAQQDAAsPLQABBAMACw8xAAcPAQoBAAEIAg8BAgEEAQ8BAgoIAQwJDwECAQABBAgPAQoLCAEMBw8BAgEAAQ8BAAEPAQIBBAEPAQIHDwMAAQQCDwEKAggBDAMPAQIBAAEECA8BAgsAAQQCDwMAAQ8BCgECAgABBAEAAQIBBAEPAgIBDwEEBA8DAAEEAg8BAgIAAQQBDwIAAQIBAAEEAQACDwECBA8BAgEECQ8BAgEEBQABDwICAgABBAQAAQIBAwEBAQUFAAEEAQABBAIAAQICAAEEAQ8HAAEPAQIEDwECAQQJDwECAQQGAAECAQcCAAEEBAABAggAAQQBAAEEAgABAgIAAQQBDwcAAQ8BAgQPAQIBBAkAAQIBBAYAAgICAAEEBAAKDwEAAQQCAAQPCAABDwECBA8BAgEEAQ8DAAEPAwABDwECAQQGAAECBA8EAAoPAQABBAIABQ8IAAECBA8BAgEEAQoHCAEMAQIBBAUAAQ8BAgQPBAAFDwEAAQ8BAAIPAQABBAEPAQAFDwcABg8BAgEEAQIHAAEEAQIBBAUAAQ8BAgQPEgAFDwcABg8BAgEEAQIHAAEEAQIBBAYAAw8CCAQAAQ8BAAEPAQAGDwQABw8BAgEAAQQKDwECBwABBAIPBQACDwEIFQAHDwECAQABBAMPAQIGDwECBwABBAIPCQABCgEMEgADDwEAAQ8HAAEPAQIRDwYAAQ8BCgEIAQABBAQAAQoDCAEMAQoDCAEMAwABCgMPAQABDwcAAQ8BAgQPDAABDwYAAQ8BAgEAAQ8BBAQAAQIDAAEEAQIDAAEEAwABAgMPAQwBDwcAAQ8BAgQPAgADDwMAAw8BAAEPBwABAgIAAQQEAAECAwABBAECAwABBwMAAQIDDwEEAQ8HAAEPAQIEDwwAAQ8GAAEPAQICAAEHBAABBwMAAQQBAgMAAQQDAAECAw8BBAkAAQIEDwIAAw8DAAMPAQABDwcAAQICAAEEBAABAgMAAQQBAgMAAQQDAAYPBwAGDwwAAg8DAAEPAgAEDwQACg8DAAYPBwAGDwIAAw8DAAMPAQABDwcABA8EAAoPAwAGDwcABg8MAAEPBwAEDwQACg8IAAEPGQANDwEACA8BAgIAAQQLDwECAQABBB8PAQIDAAIIBQ8BAgIAAQQLDwECAQABBB8PBwABCAMPAQICAAEECw8BAgEAAQQkDwYAAQICAAEECg8BAAECAQABBAEACQ8BAAMPAQADDwEEFQ8CAAECAgABBAcAAw8FAAMPDgABBAIADA8CCAcABA8gAAEEAgAKDwEICgAEDyMABw8GABUPAggDAAIIEw8BAAIPBgAXDwEICQABCBEPAQIIAAIIDw8JAAUPBgABBA0PDAABCA0PBQANDwIAAQQXDxUAAggJDwIIAgABBBsPFAABCAUPAQgTAA4PAQIBAAEEDw8LAAgPAQAEDwEAEQ8BAgEAAQQTDwMACA8BAAIPAwACDwMAAg8OAAECAQABBEQAAQ8iAAMPEQABDycAAg8cAAEPAQABD+UAAQ8BAAEPIwABDxUAAQ8BAAEPIwADDwcAAw8JAAEPAQABDxgAAg8IAA8PBQAEDwEAAQ8XAAUPBAAaDwEAAQ8PACsPAQAEDwoALQ8BACQP","v":"/wD/AP8ARgABATEACwExAAsBMQABAQEAAwEBAAMBAQABATEACgEyAAoBMwAKATIACQEzAAkBMgALAQQAIAENAAsBBAADAQEAHgEQAAEBCgABAQQAPgEXACcBGQAZAQcANQELAB4BBAADAQwAKQEEAAMBDAApAQQAAwEMACkBAgABAQEAAwEXAAMBAwAHAQEAAQEGAAMBBwAGARcAAwEDAAcBAQABAQYAAwEHAAYBFwADAQMABwEBAAEBBgADAQcABgEVAAUBAwABAQIAAQECAAEBAQABAQQABwEFAAYBFQAFAQMACQEEAAcBBQAGARUABQEIAAQBBAAHAQUAEQEKAAUBCAAEAQQABwEFABIBCQAFAQgABAEEAAcBBQADAQQAAwESAAMBCQAEAQQABwEFAAMBBAADARIAAwEFAAEBAwADAQUABwEFAAMBBAADARIAAwEEAAIBAwADAQQACAEFAAQBAwADAQ4AAQEDAAMBBAAIAQQACAEFAAUBAgADAQgACAEDAAEBBQAIAQQACAEFAAUBAgADAQgADgEEAAEBAwADAQYABgEFAAUBAgADAQgADgEDAAkBBwABAQQACQECAAMBCAAOAQMACgEGAAEBAwABAQEACAECAAoBAQAGAQgAAwEOAAwBAQADAQIAEwEGAAMBDgAKAQEAAQEBAAMBBAADAQYACgEEAAMBAQABAQEABgEFAAwBAQADAQQAAwEIAAEBAgABAQEABgEBAAwBBQARAQMADwEFABABBAARAQMADwEFABABBAAHAQUABQEDAA8BBQAJAQsABwEFAAYBAQAGAQ8AAgEUAAIBBQABAQQAAQECAAEBAQAHAQ4AIwEZADEBCwAxAQsAMQEMAAIBAQAMAQkAAwEhAAIBAQABAQcABAEJAAMBFwADAQYAAwEBAAEBBwAEAQcABgEUAAUBBgAFAQMACgEFAAcBEwAGAQUAEgEFAAcBEwAGAQUABAEKAAQBBAAIARMABgEFAAQBCgAEAQUACAESAAUBBgAEAQUAAQEBAAEBAgACAQEAAQEFAAcBEwAFAQYAEgEFAAcBEwAGAQMABgEBAAEBAQABAQYABAEHAAMBFQAFAQIAFgEHAAMBFQAJAQIAEgEFAAcBEwAGAQUABAEKAAMBBgAHAQYADAEBAAYBBQAEAQoAAwEGAAcBBgACAQMAAwEDAAEBAQAHAQQABAEKAAMBBgAHAQYADAEBAAYBBQAEAQoAAwEFAAkBBQACAQMAAwEDAAEBAQAHAQQABAEKAAMBBgAHAQYADAECAAMBAQACAQQABAEKAAMBBgAHAQYAAgEDAAMBAwABAQEABwEEAAQBCgADAQYABwEGAAwBAQAHAQQABAEKAAgBAQAZAQ0AAQEXAAMBHwAGARQAAwEfAAgBEgADASQABgEOAAUBCQABAQMAAQEDAAEBFQACAQQABwEDAAUBAwARAQwACQEEACMBCgALAQQAIwEHAAYBFQAHARMAAQECAAYBFwALAREACwEPAAkBBQAHAQ0ADQENAAUBDQADARcAFwEJAAUBGwAVAQUAFAEOAAMBDwALAQgAAQEEAAEBEQADARMAAwEIAAEBAgADAQIAAwECAFUBAQAiAQMAEQEBACcBAgAcAQEAAQEBAOUBAQABAQEAIwEBABUBAQABAQEAIwEDAAcBAwAJAQEAAQEBABgBAgAIAQ8ABQEEAAEBAQAXAQUABAEaAAEBAQAPASsAAQEEAAoBLQABASQA","fire":[[53,55]],"ports":[[375,18,51,9,13],[352,23,109,12,5],[356,59,27,1,16],[377,40,56,9,13],[376,43,32,9,13],[354,18,42,9,13],[355,6,44,9,13]],"doorInfo":[{"cells":[[18,51,9,13,8]],"branch":""},{"cells":[[23,109,12,5,2]],"branch":""},{"cells":[[59,25,1,16,6],[59,26,1,16,6],[59,27,1,16,6],[59,28,1,16,6]],"branch":""},{"cells":[[40,56,9,13,8]],"branch":""},{"cells":[[43,32,9,13,8]],"branch":""},{"cells":[[18,42,9,13,8]],"branch":""},{"cells":[[6,44,9,13,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1667,1678],[1705,1727],[1871,1885],[2023,2024],[2244,2245],[2384,2391],[2624,2625],[2706,2707],[2767,2771],[2838,2844],[2931,2933],[3137,3138],[3192,3197],[3433,3465],[3492,3493],[5314,5316],[5372,5374],[5430,5432],[5550,5552],[5612,5614],[5674,5676],[5783,5796],[1618,1678],[1667,2387],[1705,2245],[1871,2771],[2024,2624],[2244,2844],[2391,2931],[2598,2838],[2625,3465],[2707,2767],[2933,3293],[3137,3197],[3192,3492],[3433,3493],[3456,5316],[5314,5374],[5372,5432],[5430,5550],[5552,5612],[5614,5674],[5676,5796],[5783,6503]],"seams":[],"caps":[[1679,1678],[1963,2023],[2538,2598],[2646,2706],[3078,3138],[3353,3293],[3400,3460],[6563,6503]],"jumps":[],"fires":[[3353,3293]],"sites":[],"destinations":[[0,3078,3138],[1,6563,6503],[2,1679,1678],[3,3400,3460],[4,1963,2023],[5,2538,2598],[6,2646,2706]],"arrivals":[[1618,1618],[2023,2023],[2598,2598],[2706,2706],[3138,3138],[3460,3460],[6503,6503]],"gates":[]}]}},
"354": {"n":"冬之钟 · 玩偶房（西北）","w":20,"h":15,"g":"FAABBAQPAQIBBAwPAQIBBAQPAQIBBAwPAQIBBAQPAQIBBAcPAQAEDwECAQQEDwECAQQEDwQABA8BAgEEAQ8BAAIPAQIBBAsAAQ8BAgEEAQ8DAAIPAQABDwIAAQ8EAAMPAQIBBAQABw8EAAMPAQIBBAEPAgAEDwYAAg8CAAEPAQIBBAEPCwABDwIAAQ8BAAEPAQIBBAEPEQABAgEEAQ8CAAEPDAACDwECAQQBDwEABA8EAAIPAwABDwIAAQIBAAYIAQwDAAEKBwgJAAEMAQABCgkA","v":"SgABARAABAEHAAEBBAALAQQAAwECAAEBAQACAQEABAEFAAQBBwAEAQYAAgEEAAYBAgACAQQACwEBAAIBAQABAQQAEQEDAAIBAQAMAQUAAQEEAAQBAgADAQwAAwESAAEBCgA=","fire":[],"ports":[[353,9,14,18,43]],"doorInfo":[{"cells":[[9,14,18,43,0]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"landmarks":[[8,6,"玩偶 · 回忆"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[108,112],[169,172],[112,172],[169,269]],"seams":[],"caps":[[128,108],[289,269]],"jumps":[],"fires":[],"sites":[[128,108]],"destinations":[[0,289,269]],"arrivals":[[269,269]],"gates":[]}]}},
"355": {"n":"冬之钟 · 玩偶房（最西）","w":20,"h":15,"g":"FAABBAQPAQIBBAcPAQYEDwECAQQEDwECAQQHDwEGBA8BAgEEBA8BAgEEBw8BBgQPAQIBBAQPAQIBBAcPAQYEDwECAQQEAAECAQQBDwYAAQYEAAECAQQBDwEABQ8BAAEPAQABDwEAAg8EAAECAQQBDwEABQ8FAAIPBAABAgEEAQ8DAAQPAwAEDwEAAg8BAgEEBAACDwcAAQ8DAAEPAQIBBBIAAQIBBAEAAw8OAAECAQQFDw0AAQIBAAYIAQwDAAEKBwgJAAEMAQABCgkA","v":"ZQAEAQMABgEBAAQBAwABAQUAAQEBAAEBAQABAQIABAEDAAEBBQAFAQIABAEDAAMBBAADAQQAAQEEAAQBAgAHAQEAAwEDABIBAgABAQMADgEHAA0BCQADARIAAQEKAA==","fire":[],"ports":[[353,9,14,6,45]],"doorInfo":[{"cells":[[9,14,6,45,0]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"landmarks":[[17,4,"玩偶 · 回忆"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[116,117],[195,196],[209,215],[116,196],[195,215],[209,269]],"seams":[],"caps":[[97,117],[289,269]],"jumps":[],"fires":[],"sites":[[97,117]],"destinations":[[0,289,269]],"arrivals":[[269,269]],"gates":[]}]}},
"356": {"n":"冬之钟 · 东侧长廊","w":80,"h":25,"g":"HQ8BAAMPAQCYDwIATw8BAAMPAQBQDwEATw8BAAwPAQoBDDoPAQAGDwEAEw8BCggIAQxBDwEKAwgBDAEPAQoHCAEMJA8GAAQPAQABDwEAQw8GAAEPCgABDwsANA8EAAIPCgABDxAAAQ8QAAIPCQATDwECAgABBAIPAQABDwEAAQ8BAAEPBAABDwwABQ8QAAIPCQAFDwQACg8BAgIAAQQCDwoAAQ8NAAIPAQABDwYAAQ8SAAEPAQATDwQAAg8BAAEPAQABDwEAAQ8CAAEPAQABDxAAAQ8NAAMPBQAZDwMAAQQBDx8AAQ8GAAYPBgAEDxgAAQQCDwoAAQ8NAAIPAQABDwkABg8LAAEKFgABBAIPCgABDxAAAQ8IAAEPEQABAhYAAQQBDwsAAQ8QAAEPDAACDwIABA8FAAEPAQIXAAIPCgASDw8ABQ8GAAECFA8BAAQPCAABDwEAAQ8QAAEPGgAVDwEABA8KAAEPEAABDxoAFQ8BAA8PEAAcDwECEQABDz0AAQKfAA==","v":"/wD/AJQABgFKAAYBSwAEAUwABAFMAAQBTAAEAUwABAE5ABcBOQAXATkAFwE5ABcBTQABAQ8AEAEwAAEBDwAQATAAAQEPABABHAASAQEA3QE=","fire":[],"ports":[[378,21,7,8,6],[353,0,17,58,26],[360,79,23,1,36]],"doorInfo":[{"cells":[[20,7,8,6,0],[21,7,8,6,0]],"branch":"","condition":"利德尔家剧情完成前"},{"cells":[[0,15,58,26,4],[0,16,58,26,4],[0,17,58,26,4],[0,18,58,26,4]],"branch":""},{"cells":[[79,22,1,36,6],[79,23,1,36,6],[79,24,1,36,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[659,661],[1201,1220],[1780,1838],[659,1219],[1201,1361],[1220,1780],[1838,1918]],"seams":[],"caps":[[581,661],[1360,1361],[1919,1918]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,581,661],[1,1360,1361],[2,1919,1918]],"arrivals":[[1281,1281],[1918,1918]],"gates":[1460]}]}},
"357": {"n":"圣堂","w":21,"h":32,"g":"MwABCgEIAQwRAAUPDwABCgUPAQwNAAkPCwABCgkPAQwHAAEPAggLDwIIAQ8EAAEGDw8BBgQAAQYPDwEGBAABBgEPBgABDwYAAQ8BBgQAAQYBDw0AAQ8BBgQAAQYBDwUAAw8FAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGAQ8NAAEPAQYEAAEGBg8DAAYPAQYEAAEPBggBDAEAAQoGCAEPCwABBgEAAQYSAAEGAQABBhIAAQYBAAEGEgABBgEAAQYJAA==","v":"1gAGAQEABgEIAA0BCAAFAQMABQEIAA0BCAANAQgADQEIAA0BCAANAQgADQEIAA0BCAANAQgADQEIAA0BCAANAQgADQEIAA0BDQADARMAAQEUAAEBFAABARQAAQEUAAEBCgA=","fire":[],"ports":[[410,10,31,4,21]],"doorInfo":[{"cells":[[10,31,4,21,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"guideSites":[[10,14,"雪人与格尔达","357/6","从收藏库南口回支线通道，走西口进入西侧屋顶南段（无需钥匙），一路向北进圣堂门。注意地面层的门无法进入圣堂。"]],"landmarks":[[10,14,"圣堂深处 · 雪人与格尔达"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[304,640]],"seams":[],"caps":[[661,640]],"jumps":[],"fires":[],"sites":[[304,304],[304,304]],"destinations":[[0,661,640]],"arrivals":[[640,640]],"gates":[304]}]}},
"358": {"n":"克里米亚看护墓地","w":23,"h":25,"g":"Tg8CCAEPAghvDwMAFA8DABQPAwABDwEGEA8BBgEPAwABDwEGEA8BBgUAAQYQDwECAQwDAAEKAQQRDwEAAQ8BAAEPAQASDwEAAQ8BAAEPAQASDwEAAQ8BAAEPAQASDwEAAQ8BAAEPAQASDwEAAQ8BAAEPAQASDwEOAQ8BAAEPAQ4SDwEGAQ8BAAEPAQYSDwECAQwBAAEKAQQTDwEGAQABBhQPAQYBAAEGFA8BBgEAAQYKDw==","v":"wgADARQAAwEUAAMBFAADARMABQETAAMBFQABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQELAA==","fire":[],"ports":[[321,11,24,30,10]],"doorInfo":[{"cells":[[11,24,30,10,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[563,540]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,563,540]],"arrivals":[[540,540]],"gates":[]}]}},
"359": {"n":"收藏库","w":25,"h":25,"g":"UQ8BCgkIAQwODwEGCQ8BBg4PAQYJDwEGDg8BBgkPAQYODwEGCQ8BBg4PAQYJDwEGDg8BBgkPAQYODwEGCQ8BBg4PAQYJAAEGDg8BBgkPAQYsDwEAGA8BABMPAQ4JAAEODg8BBgkAAQYODwEGCQABBg4PAQIDCAEMAQABCgMIAQQSDwEGAQABBhYPAQYBAAEGFg8BBgEAAQYWDwEGAQABBhYPAQYBAAEGDA8=","v":"/wBqAAEBGAABARQACQEQAAkBEAAJARQAAQEYAAEBGAABARgAAQEYAAEBGAABAQ0A","fire":[],"ports":[[346,11,24,9,7]],"doorInfo":[{"cells":[[11,24,9,7,2]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"guideSites":[[11,16,"幽灵猎人卡纳奇","359/2","从南段篝火出发，面朝上调查室内楼梯上屋顶，走左侧通道口进支线通道。在北墙偏左（助言西侧）面朝上调查暗门两次进收藏库，建议劝他折返，并注意铁栅栏前的松动木板。"]],"landmarks":[[11,16,"铁栅栏前 · 卡纳奇"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[411,586]],"seams":[],"caps":[[611,586]],"jumps":[],"fires":[],"sites":[[411,411],[411,411]],"destinations":[[0,611,586]],"arrivals":[[586,586]],"gates":[]}]}},
"360": {"n":"冬之钟 · 王座前","w":30,"h":38,"g":"eA8LAAcPDAD/D8QPCQAEDwEABA8LAAEPCQADDwMAAw8LAAEPCQADDwMAAw8LAAEPCQADDwMAAw8LAAEPCwABDwMAAQ8NAAEPCwABDwMAAQ8NAAEPCAABDwIAAQ8DAAEPAgABDwoAAQ8LAAEPAwABDw0AAQ8LAAEPAwABDw0AAQ8LAAEPAwABDw0AAQ8LAAEPAwABDw0AAQ8GAAEPBAABDwMAAQ8EAAEPCAABDx0AAQ8dAA4PAQAPDxoABA8ZAAEEBA8aAAQP","v":"/wD/AFsACQEEAAEBBAALAQEACQEDAAMBAwALAQEACQEDAAMBAwALAQEACQEDAAMBAwALAQEACwEBAAMBAQANAQEACwEBAAMBAQANAQEACAEBAAIBAQADAQEAAgEBAAoBAQALAQEAAwEBAA0BAQALAQEAAwEBAA0BAQALAQEAAwEBAA0BAQALAQEAAwEBAA0BAQAGAQEABAEBAAMBAQAEAQEACAEBAB0BAQAdAQ4AAQEPABoBBAAaAQQAGgEEAA==","fire":[],"ports":[[356,0,36,78,23],[361,14,20,20,28]],"doorInfo":[{"cells":[[0,35,78,23,4],[0,36,78,23,4],[0,37,78,23,4]],"branch":""},{"cells":[[14,20,20,28,8]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1051,1064],[644,1064],[1051,1081]],"seams":[],"caps":[[614,644],[1080,1081]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1080,1081],[1,614,644]],"arrivals":[[644,644],[1081,1081]],"gates":[]}]}},
"361": {"n":"王座","w":41,"h":30,"g":"Dw8BAgkAAQQeDwEGCQ8BBh4PAQYJDwEGHg8BBgkPAQYeDwEGCQ8BBh4PAQYJDwEGHg8BBgkPAQYSDwEKCwgBBAkPAQILCAEMBg8BBgwACQ8MAAEGBg8BBgwAAw8DAAMPDAABBgYPAQYPDwMADw8BBgYPAQYMAAkPDAABBgYPAQYDAAEKBQgBDAIAAQ8BAAUPAQABDwIAAQoFCAEMAwABBgYPAQIBDAEAAQoBBAUPAQYCAAkPAgABBgUPAQYDAAEGBg8BAgEEAQABAgEEBQ8BBgIACQ8CAAEGBQ8BBgMAAQYGDwECAQQBAAECAQQFDwEGDQABBgUPAQYDAAEGBg8BAgEEAQABAgEEBQ8BBg0AAQYFDwEGAwABBgYPAQIBBAEAAQIBBAUPAQYNAAEGBQ8BBgMAAQYGDwECAQABCAEAAQQFDwEGDQABBgUPAQIDCAEEEA8BBg0AAQYaDwEGDQABBhoPAQYNAAEGGg8BBg0AAQYaDwEGDQABBhoPAQIECAEMAwABCgQIAQQfDwEGAwABBiQPAQYDAAEGJA8BBgMAAQYkDwEGAwABBiQPAQYDAAEGEg8=","v":"/wDIAAwBCQAMAQgAAwEHAAIBCQACAQcAAwEJAAEBCAACAQkAAgEHAAMBCQABAQgAAgEJAAIBBwADAQkAAQEIAA0BBwADAQkAAQEIAA0BBwADAQkAAQEIAA0BBwADARIADQEcAA0BHAANARwADQEcAA0BHAANASEAAwEmAAMBJgADASYAAwEmAAMBJgADARMA","fire":[],"ports":[[360,20,29,14,21],[362,5,13,19,0]],"doorInfo":[{"cells":[[19,29,14,21,2],[20,29,14,21,2],[21,29,14,21,2]],"branch":""},{"cells":[[5,13,19,0,2]],"branch":"","condition":"在最后的时间事件中接受邀请"}],"falls":[],"landmarks":[[23,15,"王座旁"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[456,466],[630,638],[456,497],[466,630],[635,1168]],"seams":[],"caps":[[538,497],[1209,1168]],"jumps":[],"fires":[],"sites":[[638,638]],"destinations":[[0,1209,1168],[1,538,497]],"arrivals":[[1168,1168]],"gates":[458]}]}},
"362": {"n":"地下台阶","w":35,"h":90,"g":"EQ8BAgEMAQABCgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEHg8BAgEEAQABAgEEDQ8=","v":"EwABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBDwA=","fire":[],"ports":[],"doorInfo":[],"falls":[],"inlets":[{"points":[[19,0]],"sources":[[361,5,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[[19,19]],"gates":[]}]}},
"363": {"n":"地下台阶 · 人偶房","w":20,"h":21,"g":"CA8BBgEAAQYRDwEGAQABBg0PAQoDCAEEAQABAgMIAQwJDwEGBA8BAAQPAQYJDwEGBA8BAAQPAQYODwEADw8JAAsPCQALDwkACw8EAAEPBAALDwkACw8JAAsPCQALDwkADQ8FAA8PBQAPDwUADw8FABEPAQATDwEAEw8BAAoP","v":"CQABARMAAQETAAEBEwABARMAAQETAAEBDwAJAQsACQELAAkBCwAEAQEABAELAAkBCwAJAQsACQELAAkBDQAFAQ8ABQEPAAUBDwAFAREAAQETAAEBEwABAQoA","fire":[],"ports":[[369,9,20,6,1]],"doorInfo":[{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,409,389]],"arrivals":[],"gates":[]}]}},
"364": {"n":"人偶房 · 栅栏门","w":20,"h":21,"g":"CA8BBgEAAQYRDwEGAQABBg4PAQoCCAEEAQABAgIIAQwLDwEGAw8BAAMPAQYLDwEGAw8BAAMPAQYPDwEAEA8HAA0PBwANDwcADQ8DAAEPAwANDwcADQ8HAA0PBwANDwcADg8FAA8PBQAPDwUADw8FABEPAQATDwEAEw8BAAoP","v":"CQABARMAAQETAAEBEwABARMAAQETAAEBEAAHAQ0ABwENAAcBDQADAQEAAwENAAcBDQAHAQ0ABwENAAcBDgAFAQ8ABQEPAAUBDwAFAREAAQETAAEBEwABAQoA","fire":[],"ports":[[365,9,13,9,14],[369,9,20,6,1]],"doorInfo":[{"cells":[[9,13,9,14,0]],"branch":""},{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[248,249],[288,289],[248,288],[289,389]],"seams":[],"caps":[[269,249],[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,269,249],[1,409,389]],"arrivals":[],"gates":[]}]}},
"365": {"n":"人偶房 · 第一次回望","w":20,"h":21,"g":"CA8BBgEAAQYRDwEGAQABBg8PAQoBCAEEAQABAgEIAQwNDwEGAg8BAAIPAQYNDwEGAg8BAAIPAQYQDwEAEQ8FAA8PBQAPDwUADw8CAAEPAgAPDwUADw8FAA8PBQAPDwUADw8FAA8PBQAPDwUADw8FABEPAQATDwEAEw8BAAoP","v":"CQABARMAAQETAAEBEwABARMAAQETAAEBEQAFAQ8ABQEPAAUBDwACAQEAAgEPAAUBDwAFAQ8ABQEPAAUBDwAFAQ8ABQEPAAUBDwAFAREAAQETAAEBEwABAQoA","fire":[],"ports":[[366,9,13,9,14],[369,9,20,6,1]],"doorInfo":[{"cells":[[9,13,9,14,0]],"branch":""},{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"inlets":[{"points":[[9,14]],"sources":[[364,9,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[248,249],[288,289],[248,288],[289,389]],"seams":[],"caps":[[269,249],[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,269,249],[1,409,389]],"arrivals":[[289,289]],"gates":[]}]}},
"366": {"n":"人偶房 · 第二次回望","w":20,"h":21,"g":"CA8BBgEAAQYRDwEGAQABBhAPAQoBBAEAAQIBDA8PAQYBDwEAAQ8BBg8PAQYBDwEAAQ8BBhEPAQASDwMAEQ8DABEPAwARDwEAAQ8BABEPAwARDwMAEQ8DABEPAwAQDwUADw8FAA8PBQAPDwUAEQ8BABMPAQATDwEACg8=","v":"CQABARMAAQETAAEBEwABARMAAQETAAEBEgADAREAAwERAAMBEQABAQEAAQERAAMBEQADAREAAwERAAMBEAAFAQ8ABQEPAAUBDwAFAREAAQETAAEBEwABAQoA","fire":[],"ports":[[367,9,13,9,14],[369,9,20,6,1]],"doorInfo":[{"cells":[[9,13,9,14,0]],"branch":""},{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"inlets":[{"points":[[9,14]],"sources":[[365,9,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[248,249],[288,289],[248,288],[289,389]],"seams":[],"caps":[[269,249],[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,269,249],[1,409,389]],"arrivals":[[289,289]],"gates":[]}]}},
"367": {"n":"人偶房 · 第三次回望","w":20,"h":21,"g":"CA8BBgEAAQYRDwEGAQABBhEPAQYBAAEGEQ8BBgEAAQYRDwEGAQABBhIPAQATDwEAEw8BABMPAQAnDwEAEw8BABMPAQATDwEAEQ8FAA8PBQAPDwUADw8FABEPAQATDwEAEw8BAAoP","v":"0QABARMAAQETAAEBEwABAREABQEPAAUBDwAFAQ8ABQERAAEBEwABARMAAQEKAA==","fire":[],"ports":[[368,9,13,9,14],[369,9,20,6,1]],"doorInfo":[{"cells":[[9,13,9,14,0]],"branch":""},{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"inlets":[{"points":[[9,14]],"sources":[[366,9,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[289,389]],"seams":[],"caps":[[269,289],[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,269,289],[1,409,389]],"arrivals":[[289,289]],"gates":[]}]}},
"368": {"n":"人偶房 · 尽头","w":20,"h":21,"g":"CA8BAgEAAQQRDwECAQABBBEPAQIBAAEEEQ8BAgEAAQQRDwECAQABBMQPBQAPDwUADw8FAA8PBQARDwEAEw8BABMPAQAKDw==","v":"/wAgAAUBDwAFAQ8ABQEPAAUBEQABARMAAQETAAEBCgA=","fire":[],"ports":[[369,9,20,6,1]],"doorInfo":[{"cells":[[9,20,6,1,0]],"branch":""}],"falls":[],"inlets":[{"points":[[9,14]],"sources":[[367,9,13]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[289,389]],"seams":[],"caps":[[409,389]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,409,389]],"arrivals":[[289,289],[389,389]],"gates":[]}]}},
"369": {"n":"终幕 · 狭窄走廊","w":23,"h":25,"g":"BQ8BBgEAAQYUDwEGAQABBhQPAQYBAAEGFA8BBgEAAQYUDwEGAQABBhQPAQYBAAEGFA8BBgEAAQYUDwEGAQABBhQPAQYBAAEGFA8BBgEAAQYUDwEGAQABBhQPAQYBAAEGFA8BBgEAAQIPCAUPAQYBABUPAQYBABUPAQYRAAUPAQIRCLgP","v":"BgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgABARYAAQEWAAEBFgARAc8A","fire":[],"ports":[[368,6,0,9,19],[370,22,15,1,14]],"doorInfo":[{"cells":[[6,0,9,19,0]],"branch":""},{"cells":[[22,15,1,14,0]],"branch":""}],"falls":[],"inlets":[{"points":[[6,1]],"sources":[[363,9,20],[364,9,20],[365,9,20],[366,9,20],[367,9,20]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[351,366],[29,351]],"seams":[],"caps":[[6,29],[367,366]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,6,29],[1,367,366]],"arrivals":[[29,29],[366,366]],"gates":[]}]}},
"370": {"n":"终幕 · 最后的篝火","w":20,"h":20,"g":"vg8DAA8PAQ4BDwMAAQ8BDgUPCAgBBAUAAQIBDA0PBQABDwEGDQ8FAAEPAQYEDw4AAQ8BBgQPDwgBBFQP","v":"vgADAREAAwEQAAUBDwAFAQ8ABQEGAA4BagA=","fire":[[11,12]],"ports":[[371,11,10,31,32],[369,0,14,21,15]],"doorInfo":[{"cells":[[10,10,31,32,2],[11,10,31,32,2],[12,10,31,32,2]],"branch":""},{"cells":[[0,14,21,15,0]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[229,231],[281,289],[229,289]],"seams":[],"caps":[[211,231],[251,231],[280,281]],"jumps":[],"fires":[[251,231]],"sites":[],"destinations":[[0,211,231],[1,280,281]],"arrivals":[[281,281]],"gates":[]}]}},
"371": {"n":"终幕 · 舞台通道","w":80,"h":65,"g":"/w+WDwEKAQgBDAMPAQotCAEMGw8BBgEAAQYDDwEGBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgYAAQQDDwEGGw8BBgEAAQYDDwEGBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgEEBA8BAgYAAQQDDwEGGw8BBgEAAQYDDwEGAQ8DAAECAQQBDwMAAQIBBAEPAwABAgEEBA8BAgEEAwABDwECAQQDAAEPAQIGAAEEAQ8CAAEGGw8BBgEAAQYDDwEGAwABDwECAQQDAAEPAQIBBAMAAQ8BAgEEAQ8CAAEPAQIBBAEPAwABAgEEAQ8DAAECBgABBAMAAQYbDwEGAQABBgMPAQYEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECAQQEAAECBgABBAMAAQYWDwUIAQQBAAECAwgBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIGAAEEAwABBhwPAQAFDwQAAg8EAAIPBAACDwQAAg8EAAIPBAAIDwMAAQYcDwEABg8BAAUPAQAFDwEABA8EAAMPAQAFDwEACg8DAAEGFg85AAEGFg85AAEGFg8CCAEMAQABCgEIAQwyAAEGGA8BBgEAAQYBDwEGAwABChIIAQwEAAEKEggBDAMAAQYYDwECAQgBBAEPAQYDAAECAQQEDwECAQQEDwECAQQEDwECAQQEAAECAQQEDwECAQQEDwECAQQEDwECAQQDAAEGHA8BBgMAAQIBBAQPAQIBBAQPAQIBBAQPAQIBBAQAAQIBBAQPAQIBBAQPAQIBBAQPAQIBBAMAAQYcDwEGAwABAgEEAwABDwECAQQDAAEPAQIBBAMAAQ8BAgEEBAABAgEEAQ8DAAECAQQBDwMAAQIBBAEPAwABAgEEAwABBhwPAQYDAAECAQQBDwMAAQIBBAEPAwABAgEEAQ8DAAECAQQEAAECAQQDAAEPAQIBBAMAAQ8BAgEEAwABDwECAQQDAAEGHA8BBgMAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAQAAQIBBAMAAQYcDwEGAwABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEBAABAgEEAwABBhwPAQYDAAIPBAACDwQAAg8EAAIPBAACDwQAAg8EAAIPBAACDwMAAQYcDwEGAwADDwEABQ8BAAUPAQAEDwQAAw8BAAUPAQAFDwEABA8DAAEGHA8BBjIAAQYcDwEGMgABBhwPAQYyAAEGHA8BAgkIAQwEAAEKFAgBDAQAAQoJCAEEIA8BBgQPAQIBBAQAAQIBAAEEBA8BAgEEBA8BAgEEBA8BAgEAAQQEAAEGBA8BBiUPAQYEDwECAQQEAAECAQABBAQPAQIBBAQPAQIBBAQPAQIBAAEEBAABBgQPAQYlDwEGAQ8DAAECAQQEAAECAQABBAMAAQ8BAgEEAwABDwECAQQDAAEPAQIBAAEEBAABBgEPAwABBiUPAQYDAAEPAQIBBAQAAQIBAAEEAQ8DAAECAQQBDwMAAQIBBAEPAwABAgEAAQQEAAEGAwABDwEGJQ8BBgQAAQIBBAQAAQIBAAEEBAABAgEEBAABAgEEBAABAgEAAQQEAAEGBAABBiUPAQYEAAECAQQEAAECAQABBAQAAQIBBAQAAQIBBAQAAQIBAAEEBAABBgQAAQYlDwEGBAACDwQAAw8EAAIPBAACDwQAAw8EAAEPBAABBiUPAQYBDwEABA8EAAQPAQAFDwEABQ8BAAUPBAACDwEAAg8BBiUPAQYpAAEGJQ8BBikAAQYlDwEGKQABBiUPAQIpCAEE/w//D/8P/w//D/8P/w9SDw==","v":"/wCWAAMBAwAvARsAAwEDAAEBBAACAQQAAgEEAAIBBAACAQQAAgEEAAgBAwABARsAAwEDAAEBBAACAQQAAgEEAAIBBAACAQQAAgEEAAgBAwABARsAAwEDAAEBAQAFAQEABQEBAAUBBAAFAQEABQEBAAgBAQADARsAAwEDAAQBAQAFAQEABQEBAAIBAQACAQEAAgEBAAUBAQAPARsAAwEDAC8BFgA6ARwAAQEFAAQBAgAEAQIABAECAAQBAgAEAQIABAEIAAQBHAABAQYAAQEFAAEBBQABAQQABAEDAAEBBQABAQoABAEWADoBFgA6ARYAOgEYAAMBAQAEARQABAEUAAQBGAADAQEABAEUAAQBFAAEARwABAEUAAQBFAAEARwABAECAAMBAwADAQMAAwEDAAQBAwADAQMAAwEDAAMBAgAEARwABAEDAAMBAwADAQMAAwECAAQBAgADAQMAAwEDAAMBAwAEARwABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEARwABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEARwABAECAAQBAgAEAQIABAECAAQBAgAEAQIABAECAAQBAgAEARwABAEDAAEBBQABAQUAAQEEAAQBAwABAQUAAQEFAAEBBAAEARwANAEcADQBHAA0ARwADwEWAA8BIAABAQQABgEWAAUBBAABASUAAQEEAAYBFgAFAQQAAQElAAEBAQAJAQMAAwEDAAMBAwADAQQABQEBAAQBJQAEAQEABgEEAAMBAwADAQMAAwEDAAgBAQABASUACwEDAAQBAgAEAQIABAEDAAoBJQALAQMABAECAAQBAgAEAQMACgElAAUBAgAEAQMABAECAAQBAgAEAQMABAEBAAUBJQABAQEAAQEEAAQBBAABAQUAAQEFAAEBBQAEAQIAAQECAAEBJQArASUAKwElACsBJQArAf8A/wD/AP8A/wD/AP8AUgA=","fire":[],"ports":[[372,6,6,15,40]],"doorInfo":[{"cells":[[6,6,15,40,0]],"branch":""}],"falls":[],"inlets":[{"points":[[31,32]],"sources":[[370,11,10]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1126,1129],[2089,2100],[3060,3071],[566,1126],[1129,2089],[2100,3060],[2591,3071]],"seams":[],"caps":[[486,566]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,486,566]],"arrivals":[[2591,2591]],"gates":[]}]}},
"372": {"n":"终幕 · 舞台前厅","w":44,"h":50,"g":"Cg8BAhYAAQQUDwECFgABBBQPAQIWAAEEFA8BAhYAAQQUDwECFgABBBQPAQIWAAEEFA8BAhYAAQQUDwEGAw8BAA0PAQAEDwEGFA8BBhYPAQYUDwEGCQ8BAAEPAQAKDwEGFA8BBhYPAQYUDwEGCg8BAAsPAQYUDwEGFgABBhQPAQYWAAEGFA8BBhYAAQYUDwEGAg8DAAwPAwACDwEGFA8BBgIPAwAMDwMAAg8BBhQPAQYBAAEPAwAMDwMAAg8BBhQPAQYWAAEGFA8BBhYAAQYUDwECBQgBDAoAAQoFCAEEFA8BBgYPCgAGDwEGFA8BBgYPCQAHDwEGFA8BBgIAAg8CAAEPCAADDwIAAg8BBhQPAQYEAAIPBAACDwYAAg8CAAEGFA8BBgIPCAACDwoAAQYUDwECBQgBDAQAAg8EAAEKBQgBBBQPAQYGDwQAAg8EAAYPAQYUDwEGBg8EAAIPBAAGDwEGFA8BBgQPDQAFDwEGFA8BBhYAAQYUDwEGAg8SAAIPAQYUDwECBQgBDAoAAQoFCAEEFA8BBgYPCgAGDwEGFA8BBgYPCgAGDwEGFA8BBgYPCgAEDwEAAQ8BBhQPAQYBDxQAAQ8BBhQPAQYCDwcAAg8KAAEPAQYUDwECAwgBDAEAAQoQCAEEGA8BBgEAAQYpDwEGAQABBikPAQYBAAEGKQ8BAgEIAQT/D1AP","v":"/wD6AAEBIQAWARYAFgEWABYBGAADAQwAAwEaAAMBDAADARgAAQEBAAMBDAADARgAFgEWABYBHAAKASIACgEiAAkBHQACAQUACAEdAAQBAgAEAQIABgECAAIBGAAIAQIACgEcAAQBAgAEASIABAECAAQBIgAEAQIABAEgAA0BGwAWARgAEgEeAAoBIgAKASIACgEiAAoBBAABARgAFAEZAAcBAgAKARsAAQErAAEBKwABASsAAQH/AH0A","fire":[],"ports":[[373,21,12,21,35]],"doorInfo":[{"cells":[[21,12,21,35,8]],"branch":""}],"falls":[],"inlets":[{"points":[[15,40]],"sources":[[371,6,6]]},{"points":[[21,13]],"sources":[[373,21,12]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[587,593],[807,810],[1073,1074],[1599,1601],[587,807],[810,1074],[1073,1601],[1599,1775]],"seams":[],"caps":[[549,593]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,549,593]],"arrivals":[[593,593],[1775,1775]],"gates":[]}]}},
"373": {"n":"终幕 · 舞台入口","w":44,"h":50,"g":"/w9FDwEGAgADDwEGAQ8CBgEPAQCoDwMAIA8WABgPEgAYDxYAGA8DAAwPAwAaDwMADA8DABgPFQAXDw0AAg8HABUPAQAGDwIAAg8GAAYPAQAbDwoABg8BABsPCgAiDwEAAg8CAAQPAQAfDxMAFg8WABUPAQAGDwgACA8BABsPCgAGDwEAHQ8IACIPBgACDwIAHQ8HAAIPDAAZDwMAAg8GAAIPBAABDwEAFQ8BAAYPCgAGDwEAGw8GAAIPAgAGDwEAGw8BAAIPBwAiDwoAHA8OAAIPBQAYDxUAFg8BAAEPBAACDw0AFg8BABYPAQD/D+8P","v":"/wD5AAMBIAAWARgAEgEYABYBGAADAQwAAwEaAAMBDAADARgAFQEXAA0BAgAHARwAAgECAAYBIgAKASIACgEiAAEBAgACAQQAAQEfABMBFgAWARwACAEkAAoBJAAIASIABgECAAIBHQAHAQIADAEZAAMBAgAGAQIABAEBAAEBHAAKASIABgECAAIBIgABAQIABwEiAAoBHAAOAQIABQEYABUBGAAEAQIADQH/AP8AHgA=","fire":[],"ports":[[372,21,12,21,13],[374,21,12,17,13]],"doorInfo":[{"cells":[[21,12,21,13,8]],"branch":"调查人偶时的剧情往返"},{"cells":[[21,12,17,13,8]],"branch":"推进舞台事件后进入最终决战"}],"falls":[],"inlets":[{"points":[[21,35]],"sources":[[372,21,12]]}],"guideSites":[[21,12,"最终舞台的人偶","373/2","篝火旁可确认已解锁的梦灵。走篝火正上方的门，穿通道到舞台，靠近并调查人偶。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[587,594],[763,769],[550,594],[587,763],[769,1561]],"seams":[],"caps":[[549,550]],"jumps":[],"fires":[],"sites":[[549,550]],"destinations":[[0,549,550],[1,549,550]],"arrivals":[[1561,1561]],"gates":[]}]}},
"374": {"n":"终幕 · 最终决战","w":35,"h":22,"g":"AgABBB0PAQIEAAEEHQ8BAgQAAQQdDwECBAABBB0PAQIEAAEEHQ8BAgQAAQQdDwECBAABBAEPGwABDwECBAABBAEPGwABDwECBAABBAEPGwABDwECBAABBAEPGwABDwECBAABBAEPGwABDwECBAABBB0PAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgQAAQQdAAECBAABBB0AAQIEAAEEHQABAgIA","v":"/wCoAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BBgAdAQYAHQEGAB0BAwA=","fire":[],"ports":[],"doorInfo":[],"falls":[],"tone":[-90,-90,-90,0],"inlets":[{"points":[[17,13]],"sources":[[373,21,12]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[[472,472]],"gates":[]}]}},
"375": {"n":"冬之钟 · 酒窖","w":20,"h":15,"g":"AQABDwEAAQ8BAAEPAQAMDwEAAQQSDwECAQQSDwECAQQSDwECAQQBDwEAEA8BAgEECgABDwcAAQIBBBAAAQQBDwECAQQRAAEPAQIBBA0AAw8BAAEPAQIBBAEAAQ8BAAEPCQADDwIAAQIBBBEAAQ8BAgEEAQACDw4AAQ8BAgEEEQABDwECAQAHCAEMAQABCggICQABBAEAAQIJAA==","v":"UgABARIACgEBAAcBAgARAQMAEQEDAA0BAwABAQMAAQEBAAEBAQAJAQMAAgECABEBAwABAQIADgEDABEBCwABARMAAQEKAA==","fire":[],"ports":[[353,9,14,18,52]],"doorInfo":[{"cells":[[9,14,18,52,0]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"guideSites":[[9,5,"酒窖里的梅贝尔","375/5","从大厅东侧篝火向左穿过中央大厅，进西南侧的酒窖门，与梅贝尔交谈可获海兰里斯酒。大厅其余四间门内为可调查的玩偶房。"]],"landmarks":[[9,5,"酒窖 · 梅贝尔（海兰里斯酒）"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[109,269]],"seams":[],"caps":[[289,269]],"jumps":[],"fires":[],"sites":[[109,109],[109,109]],"destinations":[[0,289,269]],"arrivals":[[269,269]],"gates":[109]}]}},
"376": {"n":"冬之钟 · 玩偶房（东北）","w":20,"h":15,"g":"FAABBAcPAQICAAEEBw8BAgEEBw8BAgIAAQQHDwECAQQSDwECAQQLDwIABQ8BAgEEAwABDwMABA8GAAEPAQIBBAcABA8BAAYPAQIBBBIAAQIBBAEPEQABAgEEAQ8RAAECAQQBDxEAAQIBBAMAAQ8KAAIPAgABAgEEAgAEDwcABA8BAAECAQAGCAEMAwABCgcICQABDAEAAQoJAA==","v":"XAACAQcAAwEBAAMBBAAGAQMABwEEAAEBCAASAQMAEQEDABEBAwARAQIAAwEBAAoBAgACAQIAAgEEAAcBBAABAQkAAwESAAEBCgA=","fire":[],"ports":[[353,9,14,43,33]],"doorInfo":[{"cells":[[9,14,43,33,0]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"landmarks":[[14,6,"玩偶 · 回忆"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[112,114],[151,152],[169,171],[112,152],[151,171],[169,269]],"seams":[],"caps":[[134,114],[289,269]],"jumps":[],"fires":[],"sites":[[134,114]],"destinations":[[0,289,269]],"arrivals":[[269,269]],"gates":[]}]}},
"377": {"n":"冬之钟 · 玩偶房（东南）","w":20,"h":15,"g":"FAABBAwPAQIGAAEEDA8BAgYAAQQMDwECBgABBAgPAwAHDwECAQQCDwEAAg8BAAIPBAAGDwECAQQLAAcPAQIBBAwAAw8DAAECAQQHAAEPAQABDwYAAg8BAgEEEgABAgEEAg8BAAIPBQABDwcAAQIBBAIPAQACDwsAAg8BAgEEAg8BAAIPDQABAgEABggBDAMAAQoHCAkAAQwBAAEKCQA=","v":"WQADAQsAAQECAAEBAgAEAQgACwEJAAwBAwADAQIABwEBAAEBAQAGAQQAEgEEAAEBAgAFAQEABwEEAAEBAgALAQYAAQECAA0BCQADARIAAQEKAA==","fire":[],"ports":[[353,9,14,40,57]],"doorInfo":[{"cells":[[9,14,40,57,0]],"branch":""}],"falls":[],"tone":[-14,-14,-14,0],"landmarks":[[14,7,"玩偶 · 回忆"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[171,174],[189,191],[171,191],[189,269]],"seams":[],"caps":[[154,174],[289,269]],"jumps":[],"fires":[],"sites":[[154,174]],"destinations":[[0,289,269]],"arrivals":[[269,269]],"gates":[]}]}},
"378": {"n":"利德尔家","w":17,"h":13,"g":"3Q8=","v":"3QA=","fire":[],"ports":[],"doorInfo":[],"falls":[],"inlets":[{"points":[[8,6]],"sources":[[356,21,7]]}],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[],"seams":[],"caps":[],"jumps":[],"fires":[],"sites":[],"destinations":[],"arrivals":[],"gates":[]}]}},
"408": {"n":"死灰复燃","w":42,"h":215,"g":"/wD/ADAAAQQLDwECHQABBAsPAQIdAAEECw8BAh0AAQQLDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAEIAQwBAAEKAQgmAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAEIAQwBAAEKAQgmAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAEIAQwBAAEKAQgmAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAEIAQwBAAEKAQgmAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAEIAQwBAAEKAQgmAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECJwABBAEAAQInAAEEAQABAicAAQQBAAECIgABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAUPAQAFDwECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh0AAQQLAAECHQABBAsAAQIdAAEECwABAh4ABAgBDAEAAQoECCIAAQQBDwEAAQ8BAiUAAQQBDwEAAQ8BAiUAAQQDAAECJAABBAEPAwABDwECIwABBAEPAwABDwECIwABBAUAAQIjAAEEBQABAiMAAQQFAAECIwABBAUAAQIkAAUI/wASAA==","v":"/wD/ANkACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBJAABASkAAQEpAAEBKAADAScAAwEnAAMBJgAFASUABQElAAUBJQAFAScAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEkAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALASQAAQEpAAEBKQABASgAAwEnAAMBJwADASYABQElAAUBJQAFASUABQEnAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBJAALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEkAAEBKQABASkAAQEoAAMBJwADAScAAwEmAAUBJQAFASUABQElAAUBJwABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASQACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBJAABASkAAQEpAAEBKAADAScAAwEnAAMBJgAFASUABQElAAUBJQAFAScAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEkAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALASQAAQEpAAEBKQABASgAAwEnAAMBJwADASYABQElAAUBJQAFASUABQEnAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBKQABASkAAQEpAAEBJAALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEfAAsBHwALAR8ACwEkAAEBKQABASkAAQEoAAMBJwADAScAAwEmAAUBJQAFASUABQElAAUB/wA8AA==","fire":[],"ports":[[202,18,27,6,10],[202,19,31,6,10],[202,19,65,6,10],[202,19,99,6,10],[202,19,133,6,10],[202,19,167,6,10],[202,19,201,6,10]],"doorInfo":[{"cells":[[18,27,6,10,0]],"branch":""},{"cells":[[19,31,6,10,0]],"branch":""},{"cells":[[19,65,6,10,0]],"branch":""},{"cells":[[19,99,6,10,0]],"branch":""},{"cells":[[19,133,6,10,0]],"branch":""},{"cells":[[19,167,6,10,0]],"branch":""},{"cells":[[19,201,6,10,0]],"branch":""}],"falls":[],"tone":[-34,-34,-34,0],"inlets":[{"points":[[18,205]],"sources":[[202,6,9]]}],"guideSites":[[18,27,"连战终点","408/5","逐段向北挑战。终战获胜后可在这里处理奖励与回程。"]],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1322,1326],[2624,2628],[4052,4056],[5480,5484],[6908,6912],[8336,8340],[1326,8340],[2624,2750],[4052,4178],[5480,5606],[6908,7034],[8336,8462]],"seams":[],"caps":[[1152,1110],[1321,1322],[2749,2750],[4177,4178],[5605,5606],[7033,7034],[8461,8462]],"jumps":[],"fires":[],"sites":[[1152,1110]],"destinations":[[0,1152,1110],[1,1321,1322],[2,2749,2750],[3,4177,4178],[4,5605,5606],[5,7033,7034],[6,8461,8462]],"arrivals":[[8628,8628]],"gates":[]}]}},
"409": {"n":"白之城下街 · 屋顶","w":35,"h":90,"g":"Dw8DACAPAwAgDwMAIA8DACAPAwAgDwMAFA8dABIPAwAgDwMAIA8DACAPAwAgDwMAFA8dAAYPHQAGDx0ABg8dAAYPIAADDyAAAw8gAAEPAQABDx0AAg8BAAMPHQACDwEAAw8dAAIPAQADDx0AAg8BAAMPHQACDwEAAw8BAAEPAgADDwEABQ8BAAYPAwABDwEAAw8EAAQPAgABDwEAAg8BAAoPAQACDwIABA8FAAIPAQABDwIAAg8DAAIPAQABDwIABA8BAAYPAQADDwEAAQ8BAAIPAQADDwEAAQ8DAAEPAQADDwEABA8CAAEPAQABDwcAAQ8BAAMPAQABDwMABA8BAAEPAgABDwEAAQ8CAAMPBwABDwQAAQ8EAAIPBAACDwMAAQ8DAAIPAQACDwEAAQ8EAAIPBQACDwIAAQ8CAAEPAQADDwIAAQ8BAAEPCgABDwEAAQ8CAAIPAgACDwYAAQ8CAAEPAQADDwQAAQ8BAAEPAgAEDwMAAQ8BAAEPAQACDwEAAQ8CAAEPAwADDwIAAQ8BAAIPBQABDwEAAw8DAAMPAgACDwIAAg8BAAQPAgADDwIAAw8BAAEPAQANDwIAAg8CAAIPAwACDwMAFw8CAAIPAwApDwEAAQ8DAAQPAQAZDwEAAQ8CAAsPBwAHDwcAAw8DAAEPAgAFDwcABw8NAAEPCgACDwoAAg8EAAMPAwABDwIABQ8DAAIPCgACDwQAAw8DACEPAQAiDwEAIg8BAAYPAQAYDwEAAg8BAAYPAQACDwIAFA8BAAIPAQAJDwIAFw8BACIPAQAiDwEAIg8BABgPAwAHDwEAEA8FAAMPAwAHDwEADw8MAAIPAQACDwUAEA8CAAQPAwABDwEAAQ8BAAEPBQAQDwIAAg8CAAgPBQABDwEADg8CAAwPAQACDwIAAQ8SAAsPAQACDwQADg8DAA4PAgAIDwIABg8DAA4PAgAIDwIABg8DAA0PAwAQDwoABg8FAA4PBAADDwMABg8FAA4PAwAFDwIABg8FAA4PAwAFDwMAAg8GABAPAwAFDwMAAg8BAAcPAwACDwIAAw8BAAMPAwAFDwYABw8DAAIPAgADDwEAAw8DAAEPAQABDwEAAQ8GAAgPAQAZDwMABg8BABkPAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAGDwEACg8BAA4PAwAFDwMADw8BAAgPAwAgDwMAGA8CAAYPAwADDwIAEQ8BAAQPAQAEDwMAAw8CABEPAQAEDwEABA8DAAMPAwAaDwMAAw8CABsPAwAHDwEAGA8GAAIPAwATDwEAAg8IAAIPAwATDwsAAg8DAAIPAgALDwIAAg8KAAgPAgALDwIAFA8CAAsPAgAUDwIACw8CABQPAgALDwIADQ8=","v":"/wD/AP8A/wD/AAwAAQEiAAEBDgAHAQcABwEDAAMBAQACAQUABwEHAA0BAQAKAQIACgECAAQBAwADAQEAAgEFAAMBAgAKAQIABAEDAAMBIQABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBGAADAQcAAQEQAAUBAwADAQcAAQEPAAwBBQAFARAAAgEEAAMBBQAFARAAAgEMAAUBAQABAQ4AAgEMAAEBAgACAQEAEgELAAEBAgAEAQ4AAwEOAAIBEAADAQ4AAgEQAAMBDQADARAACgEGAAMBEAAEAQMAAwEGAAMBEAADAQUAAgEGAAMBEAADAQUAAwECAAYBEAADAQUAAwECAAEBFQADAQUABgEVAAMBBQAGASIAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBIAADASAAAwEgAAMBIAAGARgAAQECAAgBGAALARgACgGNAA==","fire":[],"ports":[[347,16,40,13,46],[345,34,83,1,19],[346,1,57,21,11],[410,0,40,33,62]],"doorInfo":[{"cells":[[16,40,13,46,2]],"branch":"","condition":"面朝上调查楼梯口下地面"},{"cells":[[34,82,1,19,6],[34,83,1,19,6]],"branch":""},{"cells":[[1,57,21,11,4]],"branch":""},{"cells":[[0,39,33,62,4],[0,40,33,62,4],[0,41,33,62,4]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[1372,1378],[1386,1397],[1401,1407],[1413,1421],[1887,1888],[1997,2013],[2132,2133],[2153,2160],[2265,2266],[2269,2272],[2336,2339],[2409,2411],[2901,2903],[1372,1407],[1378,1413],[1386,1421],[1397,1887],[1888,2133],[2013,2153],[2132,2272],[2160,2265],[2266,2336],[2269,2409],[2411,2901],[2903,2938]],"seams":[],"caps":[[1400,1401],[1996,1997],[2939,2938]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,1416,1416],[1,2939,2938],[2,1996,1997],[3,1400,1401]],"arrivals":[[1401,1401],[1416,1416],[1997,1997],[2903,2903]],"gates":[]}]}},
"410": {"n":"白之城下街 · 西侧屋顶","w":35,"h":110,"g":"CA8CACEPAgAiDwEAIg8BACIPAQAfDwEAAg8BAB8PAQACDwEAHw8BAAIPAQAfDwEAAg8BACIPAQAiDwEAGQ8JABoPCQAaDwEAAg8EAAMPGgACDwQAAw8aAAIPBAADDx0AAg8DAAEPCQATDwEAAg8BAAMPCQAaDwkAGg8JACAPAwAUDwIACg8DABMPBAAJDwMABQ8CAAMPAgABDwEABQ8EAAkPAwAEDwUAAQ8BAAEPAQABDwIABA8BAAsPAwAJDwEAAQ8CAAIPAQAEDwEACw8DAAUPAQABDwkABA8BAAsPAwAEDwEAAg8JAAQPAQAKDwQABA8BAAIPCQAEDwEACg8BAAEPAQAEDwEAAw8JAAQPAQAMDwEABQ8CAA4PAQAMDwEABQ8CAAQPBgAEDwEADA8BAAYPAQAODwEADA8BABUPAQAMDwEABA8CAA8PAQAMDwEAAQ8CABIPAQABDwEACQ8DAAoPBgAEDwEAAQ8EAAYPAwAUDwEAAQ8EAAQPDQAMDwEAAg8EAAMPDQADDwEACA8BAAUPAQADDw8AAQ8BAAgPAQAFDwEACQ8JAAoPAQAPDwkACg8CABQPAwALDwEAFA8DAAIPAwACDwIAAg8BAAEPAgARDwMAAg8DAAIPAgACDwEAFA8DAAIPAwACDwIAAg8BABQPCAABDwEAAg8BAAEPAQAUDwMABg8BAAIPAQABDwEACg8CAAUPAgABDwMABg8BAAIPAQABDwEABA8BAAIPBQACDwEAAg8GAAkPAQABDwEABA8BAAIPBQABDwEAAQ8BAAEPBgAJDwEAAQ8BAAoPAgAFDwIAAQ8DAAkPAQABDwEAFA8DAAcPAQADDwEAFA8DAAcPAQADDwEAFA8DAAcPAQADDwEAFA8DAAIPBgADDwEAAQ8EAA8PAwACDwQABQ8BAAEPBAAHDwIABg8DAAIPBAAFDwEAAQ8EAAMPBwAFDwMACw8BAAQPBwADDwEABQ8DAAsPAQAEDwQADA8DAAsPCQAMDwkACQ8FAAwPCQADDwUAAQ8BABAPCgACDwUAAQ8BAAYPCgAKDwEAAQ8BAAIPAQACDwEAAw8BAAIPBAASDwEAAg8CAAEPAQABDwMAAg8EAAIPAgAUDwEAAQ8DAAIPBAACDwIAFA8BAAMPBwAYDwEAAQ8JABgPAQAGDwQADw8CAAcPAQAGDwQADw8CAAEPBQABDwEAAQ8JAA8PAgAHDwEAAQ8JAAUPDAAHDwEAAQ8JAAUPCgAJDwEABg8EAAUPAgARDwEABg8EAAUPAgARDwEABg8EAAUPAgARDwYACQ8DAAEPAgACDwUABw8HAAQPBwAIDwIABQ8CAAYPAQALDwEAAQ8BAAMPBAANDwEABQ8CAAQPAQAGDwMADQ8BAAsPAgAFDwQADA8BAAwPAQAFDwQADA8BAAwPAQAFDwEADg8CAAYPAQAFDwEAFA8CAAwPAQAKDwEAAg8FAAIPAgAGDwUAAQ8BAAYPAgACDwEABA8BAAQPAgABDwEAAQ8BAAIPBQABDwEAFA8CAAYPBQABDwEABw8BAAwPAgAGDwUAAQ8BAAcPAQAMDwIACA8BAAMPAQAHDwEADA8CAAgPAQAGDwEAAg8BAAEPAQAMDwIACA8BAAUPAQABDwEAAQ8BAAEPAQAMDwgAAg8BAAsPAQAMDwgAAg8BAAsPAQAMDw4ACA8cAAEPAQAFDw8AAw8DAAIPCAAbDwEAIg8BACIPAQAfDwQALQ8CAAIPAQACDwIAAg8FAAMPAgAEDwEAAg8BAAIPAgACDwIAAg8BAAIPAgACDwUAAw8CAAQPAQACDwEAkg8=","v":"/wDSABkBCgAZAQoAGQEKAAkBGgAJARoACQEaAAkBIAADARQAAgEKAAMBEwAEAQkAAwETAAQBCQADARQAAQELAAMBFAABAQsAAwEUAAEBCwADARQAAQEKAAQBFAABAQoAAQEBAAEBFQABAQwAAQEVAAEBDAABARUAAQEMAAEBFQABAQwAAQEVAAEBDAABARUAAQEMAAEBFQABAQsAAwEUAAEBCwADARQAAQEJAA0BDAABAQkADQEMAAEBCQAPAQoAAQEPAAkBCgABAQ8ACQEKAAIBFAADAQsAAQEUAAMBAgADAQYAAQEUAAMBAgADAQYAAQEUAAMBAgADAQYAAQEUAAgBBgABARQAAwELAAEBEQACAQEAAwELAAEBEQAGAQsAAQERAAYBCwABAREAAgEBAAMBCwABARQAAwELAAEBFAADAQsAAQEUAAMBCwABARQAAwELAAEBAQAEAQ8AAwELAAEBAQAEAQcAAgEGAAMBCwABAQEABAEDAAcBBQADAQsAAQEEAAcBAwABAQUAAwELAAEBBAAEAQwAAwELAAkBDAAJAQkABQEMAAkBCQABARAACQEJAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIAAQEiAAEBIgABASIABgEdAAcBIgABASIAAQEiAAEBIgABASIAAQEhAAIBIQACASEAAgEGAAUBFgACAQYABQEWAAIBBgAFAQkAAQEMAAIBBgAFAQkAAQEMAAIBCAABAQsAAQEMAAIBCAABAQsAAQEMAAIBCAABAQsAAQEMAAgBAgABAQsAAQEMAAgBAgABAQsAAQEMAA4BCAAcAQEAAQEFAA8BAwADAQIACAEbAAEBIgABASIAAQEfAAQB/wA=","fire":[],"ports":[[357,4,20,10,30],[409,34,62,1,40],[347,34,14,1,17],[346,30,97,1,22]],"doorInfo":[{"cells":[[4,20,10,30,8]],"branch":""},{"cells":[[34,61,1,40,6],[34,62,1,40,6],[34,63,1,40,6]],"branch":""},{"cells":[[34,13,1,17,6],[34,14,1,17,6],[34,15,1,17,6]],"branch":""},{"cells":[[30,97,1,22,6]],"branch":""}],"falls":[],"walkways":{"bands":{"0":0,"1":0,"31":0,"71":0,"100":0},"variants":[{"lines":[[507,523],[1242,1243],[1313,1321],[1391,1393],[1474,1475],[2140,2144],[2163,2168],[2739,2744],[2779,2780],[3305,3311],[3381,3387],[3422,3423],[3458,3460],[507,1242],[739,1474],[1243,1313],[1321,1391],[1393,2163],[1475,2140],[2144,2739],[2168,2203],[2744,2779],[2780,3305],[3311,3381],[3387,3422],[3423,3458]],"seams":[],"caps":[[524,523],[704,739],[2204,2203],[3425,3460]],"jumps":[],"fires":[],"sites":[],"destinations":[[0,704,739],[1,2204,2203],[2,524,523],[3,3425,3460]],"arrivals":[[523,523],[739,739],[2203,2203],[3460,3460]],"gates":[]}]}}
},
"senRules": {
"low": {"max":0,"label":"SEN ≤ 0"},
"positive": {"min":1,"label":"SEN ≥ 1"},
"clear": {"min":31,"label":"SEN ≥ 31"},
"house": {"min":100,"story":"before","label":"SEN ≥ 100，尚未与幻影交谈"},
"ruins": {"max":99,"story":"afterOrSen","label":"SEN ≤ 99，或已与幻影交谈"},
"beforeVision": {"story":"before","label":"尚未与多萝茜的幻影交谈"}
},
"senBands": {
"0": "≤ 0",
"1": "1–30",
"31": "31–70",
"71": "71–99",
"100": "≥ 100"
},
"mechanisms": {
"wardLever": {"src":[67,53,7],"dest":[66,5],"label":"蓝椅后的拉杆","text":"面朝北墙调查拉杆，选择「是」。一楼东北尽头随即出现通往器材走廊的门。","short":"拉下一楼蓝椅房拉杆"},
"deskShortcut": {"src":[69,5,33],"dest":[12,1],"label":"打开前台捷径的西门","text":"走到四楼平台西端，穿门返回前台。前台左侧随即出现直达四楼的门。","short":"先从四楼西端穿门回前台"},
"dollPass": {"src":[50,12,15],"dest":[50,0],"label":"走廊北端触发线","text":"先向北走到走廊尽头，再掉头往南。经过中段时会进入另一段走廊。取到深处的武器后，这条去路消失。","short":"先走到北端再折返"},
"dollLoot": {"src":[176,12,8],"dest":[176,0],"label":"走廊深处的武器","text":"调查北端发光处，拿到汉斯的机关枪。再向南走过中段，才会回到可离开的走廊。","short":"先拿北端的机关枪"},
"clock": {"src":[160,13,20],"dest":[160,1],"label":"塔顶密码机关","text":"观察画作后输入 1852，机关右边出现通往塔顶内侧的门。","short":"塔顶输入 1852"},
"academy": {"src":[154,21,20],"dest":[155,4],"label":"图书室深处的敌人","text":"在二楼右侧图书室调查深处的敌人并获胜。画面会切到中央书架，演出结束时你仍在图书室。由南门出来向左走，进二楼北墙中央新开的门。","short":"击败二楼图书室深处的敌人"},
"chapelLever": {"src":[61,22,5],"dest":[34,1],"label":"圣堂地下室北侧拉杆","text":"从圣堂西北侧楼梯下到地下室，在北端拉下拉杆。回到中殿后，中央出现进入蛇神祭坛的通道。","short":"拉下圣堂地下室北侧拉杆"},
"croquet": {"src":[134,12,3],"dest":[134,0],"label":"第六道球门","text":"球场从下往上依次穿过六道球门。最后一道在上方靠左，完成后从左上新门进入柱间过道。","short":"依次穿过六道球门"},
"cemeteryLights": {"src":[312,23,24],"dest":[312,5],"label":"大厅中央的四盏灯","text":"先在二、三、四楼各取一枚提灯的火种，回大厅点三盏灯。进入升降棺去五楼，经过战场，在墓地取最后一枚火种。回大厅点第四盏灯，北边的地板才会接到通往最深处的出口。","short":"点亮大厅四盏灯"},
"hiddenLadder": {"src":[345,14,8],"dest":[345,1],"label":"暗道上端拉杆","text":"从白之门右侧隐藏入口进入暗道，先处理伪装成白灵的噩梦灵（或以亡者状态前来），再向上拉杆。暗道左侧梯子接通屋顶出口。","short":"拉下暗道上端拉杆"},
"castle": {"src":[165,35,2],"dest":[202,1],"label":"城堡侧通道","text":"从女王城堡右上先走一次。迷宫大厅挡住南侧出口的棋子才会让开，可以反向回城堡。","short":"先从女王城堡一侧进入"},
"foodShortcut": {"src":[83,3,2],"dest":[82,3],"label":"食殖器官西北捷径口","text":"经胃袋与肠内到达食殖器官后，先从西北口 (3, 2) 穿回食道一次。食道左下 (3, 26) 挡路的障碍随即消失，此后可直接从食道 (3, 25) 进入食殖器官。","short":"先从食殖器官西北口穿过"},
"redCastleBridge": {"src":[135,12,3],"dest":[135,5],"label":"红城大厅北端拉杆","text":"初访须经二楼东翼、槌球场与柱间过道到石像鬼走廊，再由石像鬼走廊南口回红城大厅北端高台，调查左侧 (12, 3) 拉杆。拉下后大厅中央纵桥 (15, 5~10) 接通，可从红城大厅直达石像鬼走廊。","short":"经石像鬼走廊绕回北端拉杆"},
"shipShortcut": {"src":[11,6,42],"dest":[11,5],"label":"西侧船群捷径口","text":"首次须穿过客船亚特兰蒂斯到达西侧船群，再从 (6, 42) 穿回东侧 (51, 31) 一次。此后东侧 (51, 31) 入口开通，可直接往返西侧船群与幽冥号方向，不必再绕客船。","short":"先从西侧船群穿过这条捷径"},
"redMirror": {"src":[169,8,10],"dest":[57,3],"label":"赤之房间左上镜子","text":"先经女王城堡舞台里侧进入赤之房间，调查左上角 (8, 10) 的镜子传回库因兰德街区 (4, 79)。此后街区左下 (4, 78) 镜子开通，可直达赤之房间（约会期间关闭）。","short":"先调查赤之房间左上的镜子，约会期间关闭"}
},
"npcs": [
  {
    "name": "柴郡猫",
    "aliases": "柴郡貓 笑脸猫 Cheshire Cat",
    "sites": [
      {
        "scene": 51,
        "event": 95,
        "note": "初遇在红门旁。从门前走过，再调查猫所在的位置。首次经过时若 SEN ≤ 0，本周目会错过初遇。",
        "rule": "positive",
        "x": 29,
        "y": 59,
        "quiet": true
      },
      {
        "scene": 6,
        "event": 51,
        "note": "先在兔子洞与猫交谈，再找公园南入口左侧长椅。SEN ≥ 31 时可正常交谈并领柴郡猫戒指。进入市街上层或完成此处事件后，她会离开。",
        "rule": "positive",
        "x": 20,
        "y": 52,
        "quiet": true
      },
      {
        "scene": 2,
        "event": 47,
        "note": "兔子洞初遇后，在北区找她。击败解闷之兽后离开。",
        "rule": "positive",
        "x": 25,
        "y": 54,
        "quiet": true
      },
      {
        "scene": 9,
        "event": 46,
        "note": "初遇后可见。学院图书室的书架机关开启后离开。",
        "rule": "positive",
        "x": 5,
        "y": 80,
        "quiet": true
      },
      {
        "scene": 11,
        "event": 92,
        "note": "初遇后可见，击败达贡后离开。",
        "rule": "positive",
        "x": 55,
        "y": 40,
        "quiet": true
      },
      {
        "scene": 26,
        "event": 33,
        "note": "初遇后可见。与希伏契交谈或触发旅宿异变后离开。",
        "rule": "positive",
        "x": 17,
        "y": 33,
        "quiet": true
      },
      {
        "scene": 31,
        "event": 80,
        "note": "初遇后可见，河堤异变后离开。",
        "rule": "positive",
        "x": 87,
        "y": 46,
        "quiet": true
      },
      {
        "scene": 33,
        "event": 75,
        "note": "初遇后可见，游戏进行度达到 3 后离开。",
        "rule": "positive",
        "x": 31,
        "y": 89,
        "quiet": true
      },
      {
        "scene": 34,
        "event": 204,
        "note": "初遇后可见，拉下圣堂地下室拉杆后离开。",
        "rule": "positive",
        "x": 46,
        "y": 4,
        "quiet": true
      },
      {
        "scene": 35,
        "event": 45,
        "note": "初遇后可见，通过庭园后离开。",
        "rule": "positive",
        "x": 4,
        "y": 53,
        "quiet": true
      },
      {
        "scene": 36,
        "event": 11,
        "note": "初遇后可见，击败三骑士后离开。",
        "rule": "positive",
        "x": 18,
        "y": 21,
        "quiet": true
      },
      {
        "scene": 37,
        "event": 75,
        "note": "初遇后到血泪之池上层找她。通过胞子之森后离开。",
        "rule": "positive",
        "x": 24,
        "y": 14,
        "quiet": true
      },
      {
        "scene": 38,
        "event": 56,
        "note": "初遇后可见，击败老骑士威廉后离开。",
        "rule": "positive",
        "x": 62,
        "y": 5,
        "quiet": true
      },
      {
        "scene": 39,
        "event": 151,
        "note": "初遇后可见，击败巨人之家后离开。",
        "rule": "positive",
        "x": 49,
        "y": 28,
        "quiet": true
      },
      {
        "scene": 42,
        "event": 85,
        "note": "初遇后可在胃袋中找到这处对话点。",
        "rule": "positive",
        "x": 17,
        "y": 19,
        "quiet": true
      },
      {
        "scene": 78,
        "event": 79,
        "note": "初遇后可在公爵宅西翼内侧找到这处对话点。",
        "rule": "positive",
        "x": 6,
        "y": 5,
        "quiet": true
      },
      {
        "scene": 91,
        "event": 19,
        "note": "初遇后可见，击败唤铃的贝尔曼后离开。",
        "rule": "positive",
        "x": 9,
        "y": 7,
        "quiet": true
      },
      {
        "scene": 95,
        "event": 26,
        "note": "初遇后在屠宰场篝火房找她。击败屠夫后离开。",
        "rule": "positive",
        "x": 6,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 123,
        "event": 62,
        "note": "初遇后可见，与希伏契交谈后离开。",
        "rule": "positive",
        "x": 15,
        "y": 5,
        "quiet": true
      },
      {
        "scene": 126,
        "event": 47,
        "note": "初遇后可见，击败班达斯奈奇后离开。",
        "rule": "positive",
        "x": 87,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 151,
        "event": 36,
        "note": "初遇后可见，击败开膛手杰克后离开。",
        "rule": "positive",
        "x": 20,
        "y": 3,
        "quiet": true
      },
      {
        "scene": 156,
        "event": 46,
        "note": "初遇后，茶会场景中可触发对话。",
        "rule": "positive",
        "x": 36,
        "y": 35,
        "quiet": true
      },
      {
        "scene": 158,
        "event": 8,
        "note": "初遇后，在时计塔的篝火层可触发对话。",
        "rule": "positive",
        "x": 20,
        "y": 37,
        "quiet": true
      },
      {
        "scene": 172,
        "event": 43,
        "note": "初遇后，进行度达到 10，从图书室白门进入儿童房间。",
        "rule": "positive",
        "x": 18,
        "y": 6
      },
      {
        "scene": 152,
        "event": 71,
        "note": "G 结局后的新周目，进行度为 0 时来地牢一层。在兔子洞再次触发初遇后离开。",
        "x": 31,
        "y": 8
      },
      {
        "scene": 310,
        "event": 25,
        "note": "初遇后可见，启动升降棺后离开。",
        "rule": "positive",
        "x": 13,
        "y": 6,
        "quiet": true
      },
      {
        "scene": 331,
        "event": 21,
        "note": "初遇后可在此对话，冬之钟相关事件会改变她的出现状态。",
        "x": 11,
        "y": 5
      },
      {
        "scene": 343,
        "event": 16,
        "note": "初遇后在无风之谷找她。击败冬钟之风后离开。",
        "x": 21,
        "y": 32
      },
      {
        "scene": 347,
        "event": 102,
        "note": "初遇后可见，开启城下街的对应捷径后离开。",
        "x": 8,
        "y": 75
      },
      {
        "scene": 353,
        "event": 106,
        "note": "初遇后，在冬之钟大厅右上方出口附近找她。",
        "x": 56,
        "y": 55
      }
    ]
  },
  {
    "name": "医师布莱克威尔",
    "aliases": "医生 布莱克维尔 Blackwell",
    "sites": [
      {
        "scene": 5,
        "event": 56,
        "note": "初遇在精神病栋左下方的小巷。击败道奇森桥的解闷之兽前与她交谈。",
        "x": 11,
        "y": 15,
        "quiet": true
      },
      {
        "scene": 34,
        "event": 190,
        "note": "在市街与她交谈后，进行度达到 10 前去大圣堂篝火房找她。",
        "x": 51,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 61,
        "event": 92,
        "note": "大圣堂对话完成且进行度达到 10 后，地下室拉杆前会遇到她的魔兽形态。",
        "x": 21,
        "y": 14
      },
      {
        "scene": 152,
        "event": 79,
        "note": "将她带进地下牢后，在牢房内相遇。",
        "x": 50,
        "y": 32
      }
    ]
  },
  {
    "name": "鸡肉君",
    "aliases": "鸡哥 烤鸡 Torinikun",
    "sites": [
      {
        "scene": 166,
        "event": 8,
        "note": "初遇在查尔斯酒场。SEN ≤ 0 时会变成烤鸡，此时调查会结束他的支线。",
        "x": 10,
        "y": 13
      },
      {
        "scene": 41,
        "event": 74,
        "note": "在酒场与他交谈后，去公爵宅大门前。",
        "x": 18,
        "y": 22
      },
      {
        "scene": 30,
        "event": 28,
        "note": "在公爵宅门前交谈后，去屠宰场首间的猪圈。击败屠夫并点燃卡罗尔川篝火后，回来可以约他看雪。",
        "x": 53,
        "y": 12
      },
      {
        "scene": 31,
        "event": 93,
        "note": "在屠宰场选择带他看雪后，到河岸继续事件。",
        "x": 6,
        "y": 13
      }
    ]
  },
  {
    "name": "兔骑士巴纳伊",
    "aliases": "兔骑士 兔子骑士 巴奈 巴那伊",
    "sites": [
      {
        "scene": 53,
        "event": 11,
        "note": "初遇在兔子洞篝火旁的长椅，击败猎颅之兽后离开。",
        "x": 53,
        "y": 51
      },
      {
        "scene": 91,
        "event": 20,
        "note": "在兔子洞谈过后，他会来到鱼市场篝火旁。",
        "x": 13,
        "y": 8
      },
      {
        "scene": 108,
        "event": 30,
        "note": "完成鱼市对话后，在自恋之兽门前找受伤的巴纳伊。击败 Boss 后立即折返可给他药草瓶。",
        "x": 44,
        "y": 33
      }
    ]
  },
  {
    "name": "鹫狮子骑士格里菲",
    "aliases": "鹫狮骑士 狮鹫骑士 格里芬 Griffy",
    "sites": [
      {
        "scene": 130,
        "event": 77,
        "note": "从娼馆街上坦尼尔桥。击败解闷之兽前，听她的提醒、走过断桥，再回来交谈。",
        "x": 8,
        "y": 32,
        "quiet": true
      },
      {
        "scene": 62,
        "event": 97,
        "note": "完成坦尼尔桥的对话后，去蛇神的祭坛找她与比尔。",
        "x": 23,
        "y": 10
      },
      {
        "scene": 104,
        "event": 8,
        "note": "祭坛对话后，去心脏的庭园右上角的支路。",
        "x": 14,
        "y": 23,
        "quiet": true
      },
      {
        "scene": 143,
        "event": 48,
        "note": "沿庭园支线推进后，在红城的石像鬼走廊找她。",
        "x": 14,
        "y": 7,
        "quiet": true
      },
      {
        "scene": 252,
        "event": 13,
        "note": "接受同行后可在巢穴深处找到她。",
        "rule": "positive",
        "x": 5,
        "y": 5
      },
      {
        "scene": 27,
        "event": 9,
        "note": "完成红城的相关对话并与假海龟誓约后，可在餐厅相遇。支线后期也可回到这里。",
        "x": 12,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 57,
        "event": 59,
        "note": "完成红城阶段后，在库因兰德的篝火旁寻找。",
        "x": 6,
        "y": 78,
        "quiet": true
      },
      {
        "scene": 137,
        "event": 13,
        "note": "库因兰德支线推进后，返回女王之间触发后续。",
        "x": 10,
        "y": 14,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 25,
        "note": "监禁后的牢房位置。",
        "x": 26,
        "y": 8
      }
    ]
  },
  {
    "name": "骑士南瓜·欧尔",
    "aliases": "南瓜骑士 南瓜欧尔 Pumpkin",
    "sites": [
      {
        "scene": 33,
        "event": 42,
        "note": "初遇在利德尔墓地篝火旁。SEN ≤ 0 时无法与他交谈。",
        "x": 33,
        "y": 88
      },
      {
        "scene": 73,
        "event": 21,
        "note": "在墓地交谈后，到老骑士威廉的门前找他。",
        "x": 29,
        "y": 16
      },
      {
        "scene": 116,
        "event": 13,
        "note": "推进森林的助战事件后，从无限食物体内的篝火向北去南瓜据点。",
        "x": 12,
        "y": 22
      }
    ]
  },
  {
    "name": "白之兔诺登",
    "aliases": "白兔 白之兔 诺登 Nodens",
    "sites": [
      {
        "scene": 101,
        "event": 9,
        "note": "图书室之梦的初遇、对话与誓约位置。",
        "x": 23,
        "y": 26
      },
      {
        "scene": 101,
        "event": 15,
        "note": "游戏进行度达到 10 后，到白门前与她交谈。",
        "x": 21,
        "y": 12
      },
      {
        "scene": 181,
        "event": 7,
        "note": "童话库内的对话位置，与书架收集进度有关。",
        "x": 15,
        "y": 20
      }
    ]
  },
  {
    "name": "白熊",
    "aliases": "交换商人 白熊商人",
    "sites": [
      {
        "scene": 101,
        "event": 5,
        "note": "图书室的交换商人。",
        "x": 13,
        "y": 24
      }
    ]
  },
  {
    "name": "吓人箱",
    "aliases": "惊吓箱 灵魂炼成",
    "sites": [
      {
        "scene": 101,
        "event": 12,
        "note": "在白熊对面多次调查箱子。",
        "x": 31,
        "y": 24
      }
    ]
  },
  {
    "name": "白鸦",
    "aliases": "白鸦商人 白乌鸦 糖果商人",
    "sites": [
      {
        "scene": 152,
        "event": 35,
        "note": "地下一层，用糖果交换物品。",
        "x": 56,
        "y": 8
      }
    ]
  },
  {
    "name": "蜥蜴比尔",
    "aliases": "蜥蜴人 Bill",
    "sites": [
      {
        "scene": 62,
        "event": 2,
        "note": "初到蛇神的祭坛，在梯子旁触发相遇，可以选择扶稳梯子。",
        "x": 28,
        "y": 5,
        "quiet": true
      },
      {
        "scene": 62,
        "event": 84,
        "note": "拉下里彭大圣堂地下室的拉杆后，从中殿进入蛇神的祭坛。",
        "x": 24,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 17,
        "note": "监禁后的牢房位置。",
        "x": 14,
        "y": 21
      }
    ]
  },
  {
    "name": "蛇神",
    "aliases": "蛇神之血",
    "sites": [
      {
        "scene": 62,
        "event": 85,
        "note": "比尔誓约达到 Lv3 并完成相爱事件后，再回蛇神的祭坛。",
        "x": 24,
        "y": 8,
        "quiet": true
      }
    ]
  },
  {
    "name": "愚鸟渡渡",
    "aliases": "渡渡鸟 渡渡 多多 嘟嘟 Dodo",
    "sites": [
      {
        "scene": 37,
        "event": 53,
        "note": "初遇在血泪之池下层，靠近利德尔墓地一侧。这里可以与她交谈、推进誓约。",
        "x": 44,
        "y": 46,
        "quiet": true
      },
      {
        "scene": 74,
        "event": 13,
        "note": "渡渡与希夏的支线推进后，可在芋虫居所相遇。",
        "x": 12,
        "y": 12
      },
      {
        "scene": 152,
        "event": 18,
        "note": "监禁后的牢房位置。",
        "x": 20,
        "y": 20
      }
    ]
  },
  {
    "name": "芋虫希夏",
    "aliases": "毛毛虫 希莎 Shisha",
    "sites": [
      {
        "scene": 74,
        "event": 6,
        "note": "从分岔林道进十字路口，依次走左、下、右、上。抵达居所后，在这里与她交谈。",
        "x": 12,
        "y": 11,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 19,
        "note": "监禁后的牢房位置。",
        "x": 24,
        "y": 20
      }
    ]
  },
  {
    "name": "公爵夫人玛格丽塔·冯·蒂罗尔",
    "aliases": "女公爵 玛格丽特 公爵夫人",
    "sites": [
      {
        "scene": 80,
        "event": 14,
        "note": "从公爵宅西翼深入，到晚餐会与她交谈。",
        "x": 15,
        "y": 20,
        "quiet": true
      },
      {
        "scene": 134,
        "event": 19,
        "note": "在红城槌球场可触发她说明球门走法的事件。",
        "x": 21,
        "y": 30,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 20,
        "note": "监禁后的牢房位置。",
        "x": 37,
        "y": 10
      }
    ]
  },
  {
    "name": "拷问具的女王",
    "aliases": "伊丽莎白 拷问女王 拷问具女王 拷问女王伊丽莎白 伊麗莎白 拷問具的女王 拷問具の女王",
    "sites": [
      {
        "scene": 65,
        "event": 62,
        "note": "血泪之池池底的雾门内。普通战和「拷问女王伊丽莎白」的特殊战都从这里触发。",
        "x": 13,
        "y": 103
      }
    ]
  },
  {
    "name": "红心女王罗丽娜",
    "aliases": "心脏女王 红桃女王 洛丽娜 Lorina",
    "sites": [
      {
        "scene": 137,
        "event": 7,
        "note": "红城女王之间。王座附近可触发对话及后续誓约。",
        "x": 10,
        "y": 12,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 24,
        "note": "监禁后的牢房位置。",
        "x": 45,
        "y": 20
      }
    ]
  },
  {
    "name": "假海龟",
    "aliases": "海龟餐厅 Mock Turtle",
    "sites": [
      {
        "scene": 27,
        "event": 3,
        "note": "从叹息的海边往北进餐厅。首次开门需要万能钥匙。",
        "x": 12,
        "y": 8,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 34,
        "note": "监禁后的牢房位置。",
        "x": 50,
        "y": 20
      }
    ]
  },
  {
    "name": "擦靴人布茨",
    "aliases": "擦鞋人 强化石商人 Boots",
    "sites": [
      {
        "scene": 94,
        "event": 7,
        "note": "从鱼市场的港口进入仓库，找他购买强化石。",
        "x": 10,
        "y": 12,
        "quiet": true
      }
    ]
  },
  {
    "name": "老羊",
    "aliases": "老羊商店 绵羊",
    "sites": [
      {
        "scene": 111,
        "event": 15,
        "note": "从卡罗尔川乘船，到店内柜台找她。",
        "x": 15,
        "y": 12
      }
    ]
  },
  {
    "name": "溟海的捕食者希伏契",
    "aliases": "海象 希伏契",
    "sites": [
      {
        "scene": 125,
        "event": 10,
        "note": "穿过牡蛎的腐死海，到住所内找她。",
        "x": 14,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 198,
        "event": 13,
        "note": "监禁后的牢房位置。",
        "x": 11,
        "y": 9
      }
    ]
  },
  {
    "name": "嚣张的牡蛎",
    "aliases": "牡蠣 生蚝",
    "sites": [
      {
        "scene": 140,
        "event": 21,
        "note": "从大王乌贼所在岔路进入侧室。",
        "x": 12,
        "y": 4,
        "quiet": true
      },
      {
        "scene": 198,
        "event": 11,
        "note": "监禁后的牢房位置。",
        "x": 22,
        "y": 8
      }
    ]
  },
  {
    "name": "食尸鬼梅丽菲利亚",
    "aliases": "梅莉菲利亚 食屍鬼",
    "sites": [
      {
        "scene": 252,
        "event": 5,
        "note": "在海边的食尸鬼巢穴内触发相遇。",
        "x": 14,
        "y": 19
      }
    ]
  },
  {
    "name": "崔德尔·蒂",
    "aliases": "崔德尔双子 双胞胎 孪生子 Tweedledee",
    "sites": [
      {
        "scene": 22,
        "event": 4,
        "note": "双子房间内右边是蒂。入口在精神病栋三楼横廊右端，调查暗门后再进。击败伊迪丝后可以誓约。",
        "x": 11,
        "y": 8,
        "quiet": true
      },
      {
        "scene": 69,
        "event": 59,
        "note": "三楼横廊右端，蒂离开房间后的相遇点。需推进双子誓约事件。",
        "x": 41,
        "y": 41,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 22,
        "note": "监禁后的牢房位置（蒂）。",
        "x": 44,
        "y": 8
      }
    ]
  },
  {
    "name": "崔德尔·达姆",
    "aliases": "崔德尔双子 双胞胎 孪生子 Tweedledum",
    "sites": [
      {
        "scene": 22,
        "event": 3,
        "note": "双子房间内左边是达姆。击败伊迪丝后可以誓约。",
        "x": 10,
        "y": 8,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 21,
        "note": "监禁后的牢房位置（达姆）。",
        "x": 43,
        "y": 8
      }
    ]
  },
  {
    "name": "钝色大鹫伊迪丝",
    "aliases": "伊迪斯 伊蒂丝 伊迪絲 精神病栋boss Edith",
    "sites": [
      {
        "scene": 85,
        "event": 9,
        "note": "隔离房间内的战斗触发点。从四楼平台中央登上宽楼梯，进门后向北走过雾门。",
        "x": 12,
        "y": 23
      }
    ]
  },
  {
    "name": "暗医者哈罗德",
    "aliases": "暗医 暗医生 哈洛德 Harold",
    "sites": [
      {
        "scene": 67,
        "event": 68,
        "note": "精神病栋一楼，进入柜台旁的诊室。这是噩梦灵入侵时的起始位置。",
        "x": 4,
        "y": 16
      }
    ]
  },
  {
    "name": "多萝茜的幻影",
    "aliases": "多萝西 桃乐丝 多罗茜 Dorothy",
    "sites": [
      {
        "scene": 21,
        "event": 6,
        "note": "从精神病栋的黑纹长廊回头调查右门。SEN ≥ 100 且尚未见过幻影时可以进入魔女之家，再走内门到这里。",
        "x": 9,
        "y": 26
      }
    ]
  },
  {
    "name": "人偶爱丽丝",
    "aliases": "人偶艾莉丝 爱丽丝人偶 Alice Doll",
    "sites": [
      {
        "scene": 154,
        "event": 8,
        "note": "牛津学院二楼的图书室内。",
        "x": 21,
        "y": 12
      }
    ]
  },
  {
    "name": "帽子屋哈塔",
    "aliases": "疯帽子 疯帽匠 帽子商 Hatter",
    "sites": [
      {
        "scene": 156,
        "event": 25,
        "note": "穿过学院学寮长室去茶会，在茶桌旁交谈。",
        "x": 28,
        "y": 23,
        "quiet": true
      },
      {
        "scene": 347,
        "event": 104,
        "note": "冬之钟篇，在白之城下街与三月兔一起登场。",
        "x": 22,
        "y": 77
      },
      {
        "scene": 152,
        "event": 28,
        "note": "监禁后的牢房位置。",
        "x": 37,
        "y": 32
      }
    ]
  },
  {
    "name": "三月兔赫伊尔",
    "aliases": "三月兔 海尔 March Hare",
    "sites": [
      {
        "scene": 156,
        "event": 26,
        "note": "在无尽茶会的茶桌旁。",
        "x": 26,
        "y": 23,
        "quiet": true
      },
      {
        "scene": 347,
        "event": 105,
        "note": "冬之钟篇，在白之城下街与哈塔一起登场。",
        "x": 21,
        "y": 77
      },
      {
        "scene": 152,
        "event": 26,
        "note": "监禁后的牢房位置。",
        "x": 26,
        "y": 32
      }
    ]
  },
  {
    "name": "睡鼠山眠",
    "aliases": "山根 睡鼠 Dormouse",
    "sites": [
      {
        "scene": 156,
        "event": 27,
        "note": "在无尽茶会的茶桌旁。",
        "x": 27,
        "y": 23,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 27,
        "note": "监禁后的牢房位置。",
        "x": 34,
        "y": 38
      }
    ]
  },
  {
    "name": "狂鸟贾布加布",
    "aliases": "贾布贾布 狂鸟 Jubjub",
    "sites": [
      {
        "scene": 43,
        "event": 11,
        "note": "时计塔塔顶，进入巢穴深处。",
        "x": 15,
        "y": 15,
        "quiet": true
      },
      {
        "scene": 146,
        "event": 10,
        "note": "狂鸟相关剧情中的河边支路。",
        "x": 11,
        "y": 9
      },
      {
        "scene": 215,
        "event": 7,
        "note": "监禁后的牢房位置。",
        "x": 21,
        "y": 8
      }
    ]
  },
  {
    "name": "尸龙贾巴沃克",
    "aliases": "邪龙 加巴沃克 Jabberwock",
    "sites": [
      {
        "scene": 180,
        "event": 10,
        "note": "河堤异变后，从卡罗尔川的河堤入口前往 Boss 后方的雾门。",
        "x": 15,
        "y": 14,
        "quiet": true
      },
      {
        "scene": 215,
        "event": 6,
        "note": "监禁后的牢房位置。",
        "x": 27,
        "y": 7
      }
    ]
  },
  {
    "name": "熏烟狂躁的班达斯奈奇",
    "aliases": "班达斯纳奇 Bandersnatch",
    "sites": [
      {
        "scene": 133,
        "event": 5,
        "note": "从熏烟之森岔路进入她的住所。",
        "x": 14,
        "y": 10,
        "quiet": true
      },
      {
        "scene": 215,
        "event": 8,
        "note": "监禁后的牢房位置。",
        "x": 14,
        "y": 9
      }
    ]
  },
  {
    "name": "矮胖子",
    "aliases": "圆胖子 矮胖墩 Humpty Dumpty",
    "sites": [
      {
        "scene": 146,
        "event": 5,
        "note": "从卡罗尔川篝火往左下走，进入河道支路。",
        "x": 11,
        "y": 6,
        "quiet": true
      }
    ]
  },
  {
    "name": "雏鸟",
    "aliases": "雏鸡 雛鳥",
    "sites": [
      {
        "scene": 146,
        "event": 9,
        "note": "向河道支路的矮胖子支付 863446 魂后孵出。",
        "x": 11,
        "y": 7
      }
    ]
  },
  {
    "name": "黑之列车长海因",
    "aliases": "列车长 海茵 Hein",
    "sites": [
      {
        "scene": 45,
        "event": 11,
        "note": "从无名之森抵达废站，去站台找他出示列车票。",
        "x": 16,
        "y": 11
      }
    ]
  },
  {
    "name": "女仆维多利雅",
    "aliases": "女仆 维多利亚 維多利亞 Victoria",
    "sites": [
      {
        "scene": 45,
        "event": 12,
        "note": "无名之森尽头的车站内。",
        "x": 8,
        "y": 14
      }
    ]
  },
  {
    "name": "赤之偶像普利凯特",
    "aliases": "普利克特 普里凯特 赤色偶像 Prickett",
    "sites": [
      {
        "scene": 169,
        "event": 8,
        "note": "从女王城堡进入舞台里侧，在深处进入赤之房间。",
        "x": 10,
        "y": 13
      },
      {
        "scene": 277,
        "event": 9,
        "note": "约会事件中，在未知迷途深处相遇。",
        "x": 53,
        "y": 26
      }
    ]
  },
  {
    "name": "玛丽·安",
    "aliases": "莉耶芙 玛丽安 妖精 Mary Ann",
    "sites": [
      {
        "scene": 60,
        "event": 3,
        "note": "莉耶芙在妖精之牢内，从女王城堡的通道进入。",
        "x": 7,
        "y": 5
      }
    ]
  },
  {
    "name": "秘密姬克缇",
    "aliases": "克蒂 克缇 秘密姬",
    "sites": [
      {
        "scene": 197,
        "event": 4,
        "note": "深海区域 Boss 后方，进入为公主建造的家，再往里走一间。",
        "x": 11,
        "y": 8,
        "quiet": true
      },
      {
        "scene": 201,
        "event": 7,
        "note": "海边浸水后的剧情位置。",
        "x": 14,
        "y": 9,
        "quiet": true
      },
      {
        "scene": 198,
        "event": 14,
        "note": "监禁后的牢房位置。",
        "x": 36,
        "y": 9
      }
    ]
  },
  {
    "name": "虚无的少女梅贝尔",
    "aliases": "梅贝露 梅贝兒 Mabel",
    "sites": [
      {
        "scene": 202,
        "event": 10,
        "note": "在混沌迷宫大厅调查通往迷宫的门，可触发首次对话。",
        "x": 18,
        "y": 4
      },
      {
        "scene": 202,
        "event": 30,
        "note": "迷宫深度达到 1 后，回入口大厅，在篝火附近找她。",
        "x": 17,
        "y": 9
      },
      {
        "scene": 352,
        "event": 15,
        "note": "冬之钟篇，进城门前的相遇位置。",
        "x": 13,
        "y": 6
      },
      {
        "scene": 375,
        "event": 5,
        "note": "冬之钟大厅的酒窖内。在这里找她可获得海兰里斯酒。",
        "x": 9,
        "y": 5
      },
      {
        "scene": 356,
        "event": 30,
        "note": "推进冬之钟剧情后，在东侧长廊相遇。",
        "x": 20,
        "y": 5
      },
      {
        "scene": 361,
        "event": 6,
        "note": "冬之钟王座内的剧情位置。",
        "x": 7,
        "y": 11
      }
    ]
  },
  {
    "name": "暴杀天使兰洁莉娜",
    "aliases": "兰洁莉娜 天使 兰洁丽娜 安洁莉娜 假天使 爆杀天使",
    "sites": [
      {
        "scene": 321,
        "event": 22,
        "note": "沿看护墓地的楼梯往上，在四楼找柱子上旋转的天使。",
        "x": 14,
        "y": 10
      },
      {
        "scene": 320,
        "event": 119,
        "note": "完成楼梯上的对话后，在三楼血瀑布房间找她。",
        "x": 43,
        "y": 25
      },
      {
        "scene": 328,
        "event": 56,
        "note": "击败弗洛伦斯后，立即回到护士的呼唤所在的房间，可再遇见她。",
        "x": 11,
        "y": 73
      },
      {
        "scene": 329,
        "event": 129,
        "note": "弗洛伦斯战后的后续事件可能出现在最深处。",
        "x": 14,
        "y": 12
      }
    ]
  },
  {
    "name": "初代医院长弗洛伦斯",
    "aliases": "弗罗伦斯 弗洛伦丝 佛罗伦萨 Florence",
    "sites": [
      {
        "scene": 329,
        "event": 108,
        "note": "克里米亚看护墓地最深处，位于北侧通路尽头。",
        "x": 15,
        "y": 12
      }
    ]
  },
  {
    "name": "杰基尔博士",
    "aliases": "杰吉尔博士 Jekyll",
    "sites": [
      {
        "scene": 318,
        "event": 11,
        "note": "看护墓地二楼的侧室内。",
        "x": 9,
        "y": 10
      }
    ]
  },
  {
    "name": "麻袋女",
    "aliases": "麻袋女人",
    "sites": [
      {
        "scene": 323,
        "event": 14,
        "note": "从看护墓地一楼大厅的左下侧房门进入。",
        "x": 10,
        "y": 9,
        "quiet": true
      }
    ]
  },
  {
    "name": "剧作家洛德",
    "aliases": "剧作家 罗尔德 洛尔德",
    "sites": [
      {
        "scene": 348,
        "event": 12,
        "note": "在远隔的牢狱右侧牢房找他。",
        "x": 49,
        "y": 6
      }
    ]
  },
  {
    "name": "幽灵猎人卡纳奇",
    "aliases": "幽靈獵人 卡纳基 Carnacki",
    "sites": [
      {
        "scene": 333,
        "event": 53,
        "note": "先在雪崩之森中央找他，谈到对话开始重复。",
        "x": 25,
        "y": 11
      },
      {
        "scene": 343,
        "event": 18,
        "note": "雪崩之森对话后，在无风之谷篝火旁找他。击败冬钟之风前完成这次对话。",
        "x": 21,
        "y": 35
      },
      {
        "scene": 359,
        "event": 2,
        "note": "完成谷中对话后，进白之城下街收藏库的隐藏房间。选择让他折返。",
        "x": 11,
        "y": 16
      },
      {
        "scene": 361,
        "event": 3,
        "note": "让他从收藏库折返后，在冬之钟王座右侧找他。",
        "x": 23,
        "y": 15
      }
    ]
  },
  {
    "name": "雪之少女格尔达",
    "aliases": "格尔妲 格尔德 Gerda",
    "sites": [
      {
        "scene": 332,
        "event": 16,
        "note": "白之海滨途中的相遇点。",
        "x": 46,
        "y": 19
      },
      {
        "scene": 340,
        "event": 32,
        "note": "雪山路线推进后的相遇点。",
        "x": 50,
        "y": 27
      },
      {
        "scene": 341,
        "event": 3,
        "note": "雪原支路的雪洞内，出现时间取决于格尔达的支线。",
        "x": 10,
        "y": 8
      },
      {
        "scene": 357,
        "event": 5,
        "note": "支线后段，在白之城下街的圣堂内。",
        "x": 10,
        "y": 15
      },
      {
        "scene": 348,
        "event": 19,
        "note": "监禁后的牢房位置。",
        "x": 34,
        "y": 6
      }
    ]
  },
  {
    "name": "白狮子莱登",
    "aliases": "白狮 莱顿 雷登",
    "sites": [
      {
        "scene": 335,
        "event": 8,
        "note": "从雪崩之森往上，去狮子之砦找他。",
        "x": 17,
        "y": 4
      },
      {
        "scene": 339,
        "event": 60,
        "note": "狮子路线推进后，在白之门相遇。",
        "x": 11,
        "y": 15
      },
      {
        "scene": 352,
        "event": 13,
        "note": "决斗场之后，视狮子路线的结果出现。",
        "x": 12,
        "y": 32
      },
      {
        "scene": 348,
        "event": 23,
        "note": "监禁后的牢房位置。",
        "x": 23,
        "y": 7
      }
    ]
  },
  {
    "name": "白之独角兽尤妮丝",
    "aliases": "独角兽 尤妮斯 尤尼斯",
    "sites": [
      {
        "scene": 334,
        "event": 11,
        "note": "从雪崩之森往下，去独角兽之森找她。",
        "x": 22,
        "y": 31
      },
      {
        "scene": 339,
        "event": 54,
        "note": "独角兽路线推进后，在白之门相遇。",
        "x": 11,
        "y": 11
      },
      {
        "scene": 352,
        "event": 5,
        "note": "决斗场之后，视独角兽路线的结果出现。",
        "x": 12,
        "y": 27
      },
      {
        "scene": 348,
        "event": 22,
        "note": "监禁后的牢房位置。",
        "x": 31,
        "y": 6
      }
    ]
  },
  {
    "name": "溶解王紫夜",
    "aliases": "融解王 紫夜",
    "sites": [
      {
        "scene": 340,
        "event": 7,
        "note": "疯狂山脉的左侧岔路内。",
        "x": 17,
        "y": 47
      },
      {
        "scene": 348,
        "event": 20,
        "note": "监禁后的牢房位置。",
        "x": 17,
        "y": 8
      }
    ]
  },
  {
    "name": "兔女郎玛丽",
    "aliases": "兔女郎 兔女 玛莉",
    "sites": [
      {
        "scene": 166,
        "event": 14,
        "note": "先在查尔斯酒场与她交谈。",
        "x": 12,
        "y": 14,
        "quiet": true
      },
      {
        "scene": 59,
        "event": 9,
        "note": "接受邀请后，在娼馆街的卖春小屋相遇。",
        "x": 15,
        "y": 11,
        "quiet": true
      },
      {
        "scene": 152,
        "event": 16,
        "note": "监禁后的牢房位置。",
        "x": 20,
        "y": 8
      }
    ]
  },
  {
    "name": "无礼者蝗虫",
    "aliases": "无礼的蝗虫 蝗虫",
    "sites": [
      {
        "scene": 166,
        "event": 10,
        "note": "查尔斯酒场内的桌旁。",
        "x": 5,
        "y": 15
      }
    ]
  },
  {
    "name": "老鼠帕托",
    "aliases": "魔法老鼠 帕托",
    "sites": [
      {
        "scene": 166,
        "event": 9,
        "note": "查尔斯酒场内。",
        "x": 15,
        "y": 16
      }
    ]
  },
  {
    "name": "钓鱼人",
    "aliases": "钓鱼者 渔夫",
    "sites": [
      {
        "scene": 31,
        "event": 5,
        "note": "卡罗尔川河岸边。",
        "x": 62,
        "y": 25
      }
    ]
  },
  {
    "name": "侦探福尔摩斯",
    "aliases": "夏洛克 Holmes Sherlock",
    "sites": [
      {
        "scene": 2,
        "event": 59,
        "note": "游戏进行度为 1 时，在市街北区篝火附近相遇。",
        "x": 34,
        "y": 43,
        "quiet": true
      }
    ]
  },
  {
    "name": "开膛手杰克",
    "aliases": "开膛手 傑克 Jack the Ripper",
    "sites": [
      {
        "scene": 153,
        "event": 20,
        "note": "从市街上层往学院走，在学院前街道触发战斗。",
        "x": 14,
        "y": 12
      }
    ]
  },
  {
    "name": "基尔巴特军曹",
    "aliases": "吉尔伯特 吉尔巴特 Gilbert",
    "sites": [
      {
        "scene": 166,
        "event": 7,
        "note": "先在查尔斯酒场柜台后侧找他，进行度达到 5 后离开酒场。",
        "x": 11,
        "y": 5
      },
      {
        "scene": 5,
        "event": 18,
        "note": "离开酒场后的市街事件位置。",
        "x": 85,
        "y": 23
      }
    ]
  },
  {
    "name": "保安官沙利文",
    "aliases": "警长 沙利温 Sullivan",
    "sites": [
      {
        "scene": 166,
        "event": 12,
        "note": "先在查尔斯酒场内找他，进行度达到 5 后离开酒场。",
        "x": 14,
        "y": 5
      },
      {
        "scene": 5,
        "event": 17,
        "note": "离开酒场后的市街事件位置。",
        "x": 84,
        "y": 23
      }
    ]
  },
  {
    "name": "梦小丑",
    "aliases": "糖果商人 梦之小丑",
    "sites": [
      {
        "scene": 57,
        "event": 27,
        "note": "在库因兰德篝火附近的照相机旁买糖果。",
        "x": 26,
        "y": 80
      }
    ]
  },
  {
    "name": "隐藏小丑",
    "aliases": "隐藏商人",
    "sites": [
      {
        "scene": 57,
        "event": 106,
        "note": "G 结局之后，在库因兰德隐藏门外左下方出现。",
        "x": 6,
        "y": 41
      }
    ]
  },
  {
    "name": "说笑话的人",
    "aliases": "笑话人 Joke Man",
    "sites": [
      {
        "scene": 260,
        "event": 2,
        "note": "在库因兰德城外右侧、电影院门前的街区。",
        "x": 13,
        "y": 11
      }
    ]
  },
  {
    "name": "小红帽",
    "aliases": "红帽 红之兽 小紅帽 Red Riding Hood",
    "sites": [
      {
        "scene": 2,
        "event": 58,
        "note": "从兔子洞初进市街时，在进行度 1 触发红之兽事件。",
        "rule": "low",
        "x": 31,
        "y": 25
      },
      {
        "scene": 53,
        "event": 66,
        "note": "开启红之兽事件后，在兔子洞篝火附近交谈。进行度达到 3 后离开。",
        "rule": "low",
        "x": 48,
        "y": 51
      },
      {
        "scene": 5,
        "event": 20,
        "note": "红之兽支线开启后，在市街东侧的后续相遇点。",
        "rule": "low",
        "x": 98,
        "y": 18
      },
      {
        "scene": 33,
        "event": 23,
        "note": "开启红之兽事件后，在利德尔墓地相遇。推进进行度后离开。",
        "rule": "low",
        "x": 31,
        "y": 92
      },
      {
        "scene": 9,
        "event": 47,
        "note": "红之兽事件后，在学院门外可对话。",
        "rule": "low",
        "x": 9,
        "y": 81
      },
      {
        "scene": 26,
        "event": 32,
        "note": "红之兽事件后，在海边可对话。",
        "rule": "low",
        "x": 18,
        "y": 36
      },
      {
        "scene": 31,
        "event": 82,
        "note": "红之兽事件后，在河岸可对话。",
        "rule": "low",
        "x": 83,
        "y": 48
      },
      {
        "scene": 34,
        "event": 74,
        "note": "红之兽事件后，在大圣堂可对话。",
        "rule": "low",
        "x": 51,
        "y": 5
      },
      {
        "scene": 35,
        "event": 72,
        "note": "红之兽事件后，在庭园可对话。",
        "rule": "low",
        "x": 3,
        "y": 54
      },
      {
        "scene": 36,
        "event": 17,
        "note": "红之兽事件后，在红城正门可对话。",
        "rule": "low",
        "x": 8,
        "y": 22
      },
      {
        "scene": 39,
        "event": 153,
        "note": "红之兽事件后，在村中可对话。",
        "rule": "low",
        "x": 45,
        "y": 28
      },
      {
        "scene": 65,
        "event": 62,
        "note": "拷问具的女王战前，在池底的 Boss 房触发相遇。",
        "rule": "low",
        "x": 13,
        "y": 103
      },
      {
        "scene": 78,
        "event": 83,
        "note": "红之兽事件后，在公爵宅西翼内侧可对话。",
        "rule": "low",
        "x": 5,
        "y": 6
      },
      {
        "scene": 91,
        "event": 22,
        "note": "红之兽事件后，在鱼市场篝火附近可对话。",
        "rule": "low",
        "x": 5,
        "y": 9
      },
      {
        "scene": 95,
        "event": 35,
        "note": "红之兽事件后，在屠宰场篝火房可对话。",
        "rule": "low",
        "x": 8,
        "y": 10
      },
      {
        "scene": 112,
        "event": 11,
        "note": "旅宿内可触发对话。",
        "rule": "low",
        "x": 43,
        "y": 8
      },
      {
        "scene": 126,
        "event": 54,
        "note": "红之兽事件后，在熏烟之森可对话。",
        "rule": "low",
        "x": 93,
        "y": 11
      },
      {
        "scene": 151,
        "event": 38,
        "note": "红之兽事件后，在娼馆内可对话。",
        "rule": "low",
        "x": 22,
        "y": 5
      }
    ]
  }
],
"trails": {
  "groups": [
    {
      "name": "机关走法",
      "routes": [
        {
          "title": "精神病栋 · 去隔离房间打伊迪丝",
          "sources": [
            "前3"
          ],
          "note": "初访要在一楼拉杆开路。到了二楼，从血迹环廊上排最右门进日记病房，再从刚进来的南口退回。已开前台捷径时可直接上四楼。",
          "steps": [],
          "common": "精神病栋 · 去隔离房间打伊迪丝",
          "ward": {
            "goal": "isolation",
            "origin": "desk",
            "required": null
          }
        },
        {
          "title": "牛津学院 · 进入学寮长室",
          "sources": [
            "中1"
          ],
          "note": "二楼中央的门由右侧图书室的战斗开启。已经在校内可从图书室这一步开始，书架已开可直接选最后一步。",
          "steps": [
            {
              "kind": "walk",
              "title": "穿过正门，进入学院",
              "guide": [
                [
                  9,
                  1
                ],
                [
                  9,
                  2
                ],
                [
                  155
                ]
              ],
              "note": "装备伊迪丝的戒指。从学院门外篝火往东穿过外门，再到北边校舍入口。",
              "start": "fire",
              "begin": [
                5,
                83
              ]
            },
            {
              "kind": "walk",
              "title": "进二楼右侧图书室，触发书架机关",
              "guide": [
                [
                  155,
                  1
                ],
                [
                  154
                ]
              ],
              "note": "上二楼后先向右，进走廊右端的图书室。往里走到中央的人影前，调查并击败它。",
              "opens": "academy",
              "returnEvent": "155/66",
              "returnAt": [
                21,
                21
              ],
              "target": "154/5"
            },
            {
              "kind": "walk",
              "title": "从图书室南门返回，找二楼中央门",
              "guide": [
                [
                  154,
                  0
                ],
                [
                  155
                ]
              ],
              "note": "战后镜头会给你看移开的书架，随后回到图书室。向南走到底，从原门出去，沿二楼向左走到北墙中央。",
              "target": "155/67"
            },
            {
              "kind": "walk",
              "title": "穿过书架后的门进学寮长室",
              "guide": [
                [
                  155,
                  4
                ],
                [
                  149
                ]
              ],
              "note": "进中央新露出的门就到了学寮长室。从南侧落点往北是 Boss 雾门。",
              "target": "149/6"
            }
          ],
          "common": "牛津学院 · 进入学寮长室"
        },
        {
          "title": "精神病栋 · 拉下蓝椅房拉杆，打开一楼东北门",
          "sources": [
            "前3"
          ],
          "note": "从一楼篝火厅向右，沿东南走廊去蓝椅房。在北墙拉下拉杆后，由南门回到一楼，去最右上角的新门。",
          "steps": [],
          "common": "精神病栋 · 拉下蓝椅房拉杆，打开一楼东北门",
          "ward": {
            "goal": "equipment",
            "origin": "floor1",
            "required": "wardLever"
          }
        },
        {
          "title": "精神病栋 · 从四楼打开前台左门捷径",
          "sources": [
            "前3"
          ],
          "note": "捷径要从四楼平台西端穿回前台才会打开。起点可选你现在所在的病房或走廊。",
          "steps": [],
          "common": "精神病栋 · 从四楼打开前台左门捷径",
          "ward": {
            "goal": "desk",
            "origin": "floor4",
            "required": "deskShortcut"
          }
        },
        {
          "title": "精神病栋 · 找到三楼暗门和双子的房间",
          "sources": [
            "前3"
          ],
          "note": "沿三楼横廊走到最右端，面朝北墙调查一次使暗门显现，再调查一次进入。",
          "steps": [],
          "common": "精神病栋 · 找到三楼暗门和双子的房间",
          "ward": {
            "goal": "twins",
            "origin": "floor3",
            "required": null
          }
        },
        {
          "title": "里彭大圣堂 · 拉杆打开蛇神祭坛",
          "sources": [
            "中2"
          ],
          "note": "机关在地下室，打开的入口在中殿中央。拉完需要原路上楼。",
          "steps": [
            {
              "kind": "walk",
              "title": "从篝火下地下室，拉北端拉杆",
              "guide": [
                [
                  34,
                  3
                ],
                [
                  61
                ]
              ],
              "note": "沿中殿西北侧楼梯下楼。走到地下室北端，面对拉杆调查并选「是」。",
              "start": "fire",
              "opens": "chapelLever",
              "target": "61/6",
              "begin": [
                48,
                9
              ]
            },
            {
              "kind": "walk",
              "title": "返回中殿，从中央通道进入祭坛",
              "guide": [
                [
                  61,
                  0
                ],
                [
                  34,
                  1
                ],
                [
                  62
                ]
              ],
              "note": "从地下室南侧楼梯回中殿，折往中央新开的入口，进入蛇神的祭坛。"
            }
          ],
          "common": "里彭大圣堂 · 拉杆打开蛇神祭坛"
        },
        {
          "title": "心脏的庭园 · 拉杆开篝火捷径",
          "sources": [
            "中3"
          ],
          "note": "初访须绕行庭园迷宫才能到达中段拉杆。拉下后南侧篝火区正北的捷径通道接通，去红城可省去大半绕路。",
          "steps": [
            {
              "kind": "walk",
              "title": "从南侧篝火绕行庭园到捷径拉杆",
              "guide": [
                [
                  35
                ]
              ],
              "note": "从西南侧篝火向东进入庭园，穿过东半区后向北折返，再一路向西经过「前方，有捷径。」助言，调查拉杆并选「是」。",
              "start": "fire",
              "target": "35/41",
              "begin": [
                5,
                58
              ]
            },
            {
              "kind": "walk",
              "title": "从拉杆继续向西北前往红城正门",
              "guide": [
                [
                  35,
                  2
                ],
                [
                  36
                ]
              ],
              "note": "拉杆后下方 (10, 46) 捷径即连通篝火区；也可以直接从拉杆处继续向西北绕行，由最西北角出口去红城正门。"
            }
          ],
          "common": "心脏的庭园 · 拉杆开篝火捷径"
        },
        {
          "title": "无限食物 · 胃袋拉杆与食殖器官捷径",
          "sources": [
            "后4"
          ],
          "note": "无限食物体内有两处捷径：胃袋中段拉杆打通篝火到东半区的桥；食殖器官西北口可单向打通回食道下层的直达路。",
          "steps": [
            {
              "kind": "walk",
              "title": "胃袋篝火绕行到中段拉杆",
              "guide": [
                [
                  42
                ]
              ],
              "note": "从胃袋篝火 (18, 22) 向南绕行东半区，经「前方，有拉杆。」助言到 (28, 20) 拉下拉杆并选「是」。篝火右下 (21~23, 23) 的桥随之接通，去肠内可省去大半绕路。",
              "start": "fire",
              "target": "42/2",
              "begin": [
                18,
                22
              ]
            },
            {
              "kind": "walk",
              "title": "经肠内到食殖器官，找到西北捷径口",
              "guide": [
                [
                  42,
                  3
                ],
                [
                  84,
                  1
                ],
                [
                  83
                ]
              ],
              "note": "从胃袋篝火出发走东北口进肠内，穿过肠内进入食殖器官后一路向西北，经「是捷径啊。」助言走到西北角 (3, 2) 出口。",
              "start": "fire",
              "opens": "foodShortcut",
              "target": "83/6",
              "begin": [
                18,
                22
              ]
            },
            {
              "kind": "walk",
              "title": "穿西北口回食道，此后可直达食殖器官",
              "guide": [
                [
                  83,
                  1
                ],
                [
                  82
                ]
              ],
              "note": "穿过食殖器官西北口回到食道 (3, 26) 后，挡路的障碍自动消失。此后可直接从食道左下 (3, 25) 进入食殖器官（前往深处 Boss 孕妇蛋糕）。"
            }
          ],
          "common": "无限食物 · 胃袋拉杆与食殖器官捷径"
        },
        {
          "title": "茸村 · 蘑菇机关开通篝火北侧捷径",
          "sources": [
            "后2"
          ],
          "note": "茸村篝火西北侧有障碍阻断直行通道。先绕行村子西侧至上方调查蘑菇机关，清除障碍后即可从篝火与村南直接北上。",
          "steps": [
            {
              "kind": "walk",
              "title": "从茸村篝火绕行西侧到上方蘑菇机关",
              "guide": [
                [
                  39
                ]
              ],
              "note": "从茸村东侧篝火 (50, 30) 向西再绕行村子西半区至上方 (39, 28) 调查大蘑菇，正下方 (39, 30~31) 挡路障碍随即清除。",
              "start": "fire",
              "target": "39/71",
              "begin": [
                50,
                30
              ]
            }
          ],
          "common": "茸村 · 蘑菇机关开通篝火北侧捷径"
        },
        {
          "title": "无名之森 · 砍倒木头开篝火捷径",
          "sources": [
            "后2"
          ],
          "note": "林地篝火南侧被地形隔断。绕行林地至西侧砍倒木头搭起独木桥后，从篝火往南即可大幅缩短去汉诺威废站的路程。",
          "steps": [
            {
              "kind": "walk",
              "title": "从林地篝火绕行至西侧砍倒木头",
              "guide": [
                [
                  161
                ]
              ],
              "note": "从无名之森篝火 (128, 17) 向西、南绕行林地到达 (120, 41)，调查并选择砍倒木头，东侧 (121~122, 41) 随即搭起连通篝火区的独木桥。",
              "start": "fire",
              "target": "161/33",
              "begin": [
                128,
                17
              ]
            }
          ],
          "common": "无名之森 · 砍倒木头开篝火捷径"
        },
        {
          "title": "红城 · 穿六道球门，开左上角的门",
          "sources": [
            "中3",
            "中4"
          ],
          "note": "从球场南边往北，依次踩过六个球门。地图逐个定位。走错顺序要从第一道重来。",
          "steps": [
            {
              "kind": "walk",
              "title": "第一道 · 南侧入口旁",
              "guide": [
                [
                  134
                ]
              ],
              "note": "从红城二楼东翼进球场，先穿过南部偏右的第一道。",
              "start": "from:148",
              "target": "134/5",
              "begin": [
                16,
                38
              ]
            },
            {
              "kind": "walk",
              "title": "第二道 · 向左上",
              "guide": [
                [
                  134
                ]
              ],
              "note": "转向左上方的第二道。",
              "target": "134/6"
            },
            {
              "kind": "walk",
              "title": "第三道 · 继续向左上",
              "guide": [
                [
                  134
                ]
              ],
              "note": "向左上走，穿过西边的第三道。",
              "target": "134/7"
            },
            {
              "kind": "walk",
              "title": "第四道 · 转向右上",
              "guide": [
                [
                  134
                ]
              ],
              "note": "现在横向绕到右上，穿过第四道。",
              "target": "134/8"
            },
            {
              "kind": "walk",
              "title": "第五道 · 回到左上方",
              "guide": [
                [
                  134
                ]
              ],
              "note": "转回左上方，穿过第五道。",
              "target": "134/9"
            },
            {
              "kind": "walk",
              "title": "第六道 · 北侧靠左",
              "guide": [
                [
                  134
                ]
              ],
              "note": "再往左上穿第六道，球场左上角的出口就会打开。",
              "opens": "croquet",
              "target": "134/10"
            },
            {
              "kind": "walk",
              "title": "从左上新门进入柱间过道",
              "guide": [
                [
                  134,
                  0
                ],
                [
                  142
                ]
              ],
              "note": "从最后一道球门往左，走左上墙边新出现的入口。"
            }
          ],
          "common": "红城 · 穿六道球门，开左上角的门"
        },
        {
          "title": "红城 · 拉下大厅北端拉杆，接通石像鬼走廊捷径",
          "sources": [
            "中3",
            "中4"
          ],
          "note": "大厅通往石像鬼走廊的中央纵桥初访时断开。须先经二楼东翼、槌球场和柱间过道到石像鬼走廊，再由南口绕回大厅北端拉杆。",
          "steps": [
            {
              "kind": "walk",
              "title": "从红城正门经槌球场与柱间过道到石像鬼走廊",
              "guide": [
                [
                  36,
                  1
                ],
                [
                  135,
                  2,
                  29,
                  16
                ],
                [
                  148,
                  2
                ],
                [
                  134,
                  0
                ],
                [
                  142,
                  1
                ],
                [
                  143
                ]
              ],
              "note": "从红城正门篝火进大厅，上二楼走右上出口进二楼东翼，穿过槌球场（依次走六道球门）和摆斧的柱间过道，抵达石像鬼走廊。",
              "start": "fire",
              "begin": [
                11,
                24
              ]
            },
            {
              "kind": "walk",
              "title": "由石像鬼走廊南口回大厅北端高台，拉下拉杆",
              "guide": [
                [
                  143,
                  1
                ],
                [
                  135
                ]
              ],
              "note": "在石像鬼走廊向左走，走南侧入口回到红城大厅北端高台，经「左边有拉杆哟。」助言调查左侧 (12, 3) 拉杆并选「是」。",
              "opens": "redCastleBridge",
              "target": "135/2"
            },
            {
              "kind": "walk",
              "title": "大厅中央纵桥接通，可直达石像鬼走廊",
              "guide": [
                [
                  135,
                  5
                ],
                [
                  143
                ]
              ],
              "note": "拉杆后大厅中央 (15, 5~10) 的纵桥随即接通。此后从红城正门进大厅可直接向北过桥前往石像鬼走廊与女王之间。"
            }
          ],
          "common": "红城 · 拉下大厅北端拉杆，接通石像鬼走廊捷径"
        },
        {
          "title": "时计塔 · 解开塔顶密码门，进入巢穴",
          "sources": [
            "中2"
          ],
          "note": "从外壁上塔顶。在画前等待可以看到四位密码 1852。",
          "steps": [
            {
              "kind": "walk",
              "title": "从外壁进塔顶密码房",
              "guide": [
                [
                  159,
                  0
                ],
                [
                  160
                ]
              ],
              "note": "沿外壁向塔顶入口走，进屋到画作旁边，调查输入处并输入 1852。",
              "opens": "clock",
              "target": "160/13"
            },
            {
              "kind": "walk",
              "title": "穿过新门，再走北口进巢穴",
              "guide": [
                [
                  160,
                  1,
                  14,
                  21
                ],
                [
                  160,
                  4
                ],
                [
                  43
                ]
              ],
              "note": "从密码机关右边新出现的门进去。落在塔顶内侧后沿栈道向北，进入巢穴。"
            }
          ],
          "common": "时计塔 · 解开塔顶密码门，进入巢穴"
        },
        {
          "title": "白之门 · 正门被毁时从暗道上屋顶",
          "sources": [],
          "note": "尤妮丝线正门会被落雷毁坏，须从白之门右侧隐藏入口绕行。先处理暗道内伪装成白灵的噩梦灵（或以亡者状态前来），再拉杆接通左侧梯子。",
          "steps": [
            {
              "kind": "walk",
              "title": "从白之门找到暗道拉杆",
              "guide": [
                [
                  339,
                  2
                ],
                [
                  345
                ]
              ],
              "note": "沿白之门走到最右侧，面朝上调查隐藏入口（显现后再进），进暗道后往北先处理噩梦灵再拉杆。",
              "opens": "hiddenLadder",
              "target": "345/2"
            },
            {
              "kind": "walk",
              "title": "走西边新接通的梯子上屋顶",
              "guide": [
                [
                  345,
                  1
                ],
                [
                  409
                ]
              ],
              "note": "从拉杆回到左侧梯子，经暗道西口上白之城下街屋顶。"
            }
          ],
          "common": "白之门 · 正门被毁时从暗道上屋顶"
        }
      ],
      "common": true
    },
    {
      "name": "前篇",
      "routes": [
        {
          "title": "开局：兔子洞、小瓶与渡渡",
          "sources": [
            "前1"
          ],
          "note": "从坠落之间走到血池。想拿柴郡猫戒指，先在兔子洞红门旁完成初遇。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                1,
                51
              ],
              "note": ""
            },
            {
              "kind": "point",
              "title": "兔子洞红门旁找柴郡猫",
              "guide": [
                [
                  51
                ]
              ],
              "note": "在红门旁触发相遇，往回走，再回来与猫说话。初遇需要 SEN 大于 0。",
              "rule": "positive",
              "target": "51/95"
            },
            {
              "kind": "road",
              "pair": [
                51,
                54
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                54,
                370
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                370,
                37
              ],
              "note": "从上层血瀑布向下，这处落差可以直接跳。"
            },
            {
              "kind": "point",
              "title": "下层接渡渡誓约",
              "guide": [
                [
                  37
                ]
              ],
              "note": "从瀑布落地后往墓地这一侧走，找赛跑中的渡渡。",
              "target": "37/53"
            },
            {
              "kind": "road",
              "pair": [
                37,
                33
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "兔子洞经熏烟之森到鱼市场",
          "sources": [
            "前2"
          ],
          "note": "起点是兔子洞红门内的篝火。从森林侧乘升降机进入鱼市，全程可以步行。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                53,
                47
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                47,
                25
              ],
              "note": ""
            },
            {
              "kind": "walk",
              "title": "从鱼市主街点亮篝火",
              "guide": [
                [
                  86,
                  1,
                  58,
                  12
                ],
                [
                  91
                ]
              ],
              "note": "从升降机出来沿东侧街道往北，进北侧靠右的房门，入屋后往左到篝火。去屠宰场时从这里出发。",
              "finish": "fire"
            }
          ]
        },
        {
          "title": "市街到雾之公园取柴郡猫戒指",
          "sources": [
            "前3",
            "海1"
          ],
          "note": "先在兔子洞见过猫。公园南门首次需要万能钥匙，和猫正常交谈需要 SEN ≥ 31。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                5,
                4
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                4,
                6
              ],
              "note": ""
            },
            {
              "kind": "point",
              "title": "入口左侧长椅领戒指",
              "guide": [
                [
                  6
                ]
              ],
              "note": "进公园后找南侧篝火，向左去长椅。先和猫交谈再去市街上层。",
              "start": "fire",
              "rule": "clear",
              "target": "6/51",
              "begin": [
                37,
                66
              ]
            }
          ]
        },
        {
          "title": "熏烟之森篝火取隐身魔书",
          "sources": [
            "前2"
          ],
          "note": "目标是魔书【看不见的身体】。从森林走到鱼市场升降机，下到底后，出机舱前先搜尸。",
          "steps": [
            {
              "kind": "walk",
              "title": "森林中段到升降机底层",
              "guide": [
                [
                  126,
                  1
                ],
                [
                  127,
                  1
                ],
                [
                  128,
                  1
                ],
                [
                  129
                ]
              ],
              "note": "从中段篝火沿东侧通道走到森林尽头，乘升降机下行，到下层调查尸体。",
              "start": "fire",
              "target": "129/15",
              "begin": [
                87,
                13
              ]
            }
          ]
        },
        {
          "title": "精神病栋：前台到隔离房间",
          "sources": [
            "前3"
          ],
          "note": "首次要绕一楼拉杆。已开通前台左门时，地图会改走四楼捷径。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                5,
                12
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                12,
                85
              ],
              "note": ""
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "中篇",
      "routes": [
        {
          "title": "兔子洞：胸像密室的法拉克斯",
          "sources": [
            "中1"
          ],
          "note": "从兔子洞篝火往胸像长廊走。通往密室的胸像在 SEN ≥ 31 时可用。",
          "steps": [
            {
              "kind": "walk",
              "title": "从篝火穿胸像去隐藏房",
              "guide": [
                [
                  53,
                  3,
                  15,
                  37
                ],
                [
                  53
                ]
              ],
              "note": "在长廊调查通往隐藏房的胸像。密室中处理法拉克斯事件取魔书，返回时调查密室内的胸像。",
              "start": "fire",
              "rule": "clear",
              "target": "53/68",
              "begin": [
                50,
                51
              ]
            }
          ]
        },
        {
          "title": "鱼市场篝火到屠宰场、卡罗尔川",
          "sources": [
            "中1",
            "后1"
          ],
          "note": "从鱼市场的室内篝火出发，沿冷冻室到屠宰场。屠夫房是通往河岸的出口。",
          "steps": [
            {
              "kind": "walk",
              "title": "从鱼市篝火穿过冷冻室",
              "guide": [
                [
                  91,
                  2
                ],
                [
                  92,
                  1
                ],
                [
                  30,
                  1
                ],
                [
                  95
                ]
              ],
              "note": "篝火上方偏右的小口通冷冻室。沿冷冻室走到右下，进入屠宰场首间，再走下方的门点篝火。",
              "start": "fire",
              "finish": "fire",
              "begin": [
                8,
                8
              ]
            },
            {
              "kind": "walk",
              "title": "从屠宰场篝火去河岸",
              "guide": [
                [
                  95,
                  1
                ],
                [
                  105,
                  1
                ],
                [
                  31
                ]
              ],
              "note": "走篝火房右下的门，穿过屠夫所在的房间，从北口抵达卡罗尔川。",
              "start": "fire",
              "begin": [
                9,
                12
              ]
            },
            {
              "kind": "road",
              "pair": [
                31,
                9
              ],
              "note": "如要接学院线，先往北岸找升降机。学院正门另需伊迪丝的戒指。"
            }
          ]
        },
        {
          "title": "学院正门、学寮长室与茶会",
          "sources": [
            "中1",
            "中2"
          ],
          "note": "装备伊迪丝的戒指再进学院。图书室里的敌人控制二楼中央的书架。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                9,
                156
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                156,
                24
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                24,
                159
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                159,
                43
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "卡罗尔川渡船去老羊的店",
          "sources": [
            "中2"
          ],
          "note": "河上有两个登船点。买东西走主河道的船，去雪国才需要经过北岸。",
          "steps": [
            {
              "kind": "walk",
              "title": "从河岸篝火到店内柜台",
              "guide": [
                [
                  31,
                  0
                ],
                [
                  32,
                  1
                ],
                [
                  111
                ]
              ],
              "note": "从篝火向西到河边的小船，渡到对岸后进屋。回程在店外调查原船。",
              "start": "fire",
              "target": "111/15",
              "begin": [
                87,
                49
              ]
            }
          ]
        },
        {
          "title": "公爵宅：从主厅到晚餐会取列车票",
          "sources": [
            "中3",
            "后2"
          ],
          "note": "初访从主厅东翼绕到高处，再进西翼。列车票用在汉诺威废站。",
          "steps": [
            {
              "kind": "walk",
              "title": "从前庭进主厅，绕到内侧篝火",
              "guide": [
                [
                  41,
                  1
                ],
                [
                  75,
                  2,
                  22,
                  33
                ],
                [
                  76,
                  0,
                  0,
                  7
                ],
                [
                  75,
                  3,
                  10,
                  12
                ],
                [
                  77,
                  0
                ],
                [
                  78,
                  2,
                  24,
                  28
                ],
                [
                  79,
                  0,
                  10,
                  18
                ],
                [
                  78
                ]
              ],
              "note": "从主厅右门经东翼左上口返回，到平台走左门。进内侧后先走下层右口，从隔壁绕到上层，再由左口回来才到篝火。",
              "finish": "fire"
            },
            {
              "kind": "walk",
              "title": "从内侧篝火去晚餐会",
              "guide": [
                [
                  78,
                  1,
                  24,
                  8
                ],
                [
                  79,
                  2
                ],
                [
                  80
                ]
              ],
              "note": "从篝火这一层走上方的右门，进下一间后往北。进入晚餐会，从南门往上走会先触发夫人的事件。",
              "start": "fire",
              "target": "80/17",
              "begin": [
                6,
                7
              ]
            },
            {
              "kind": "point",
              "title": "晚餐会事件后取列车票",
              "guide": [
                [
                  80
                ]
              ],
              "note": "和平路线先安慰她，献上看不见的胡椒和肉，再与夫人交谈。若已击败或监禁她，调查桌边的发光点取票。",
              "target": "80/14"
            }
          ]
        },
        {
          "title": "红城：槌球场到红心女王",
          "sources": [
            "中3",
            "中4"
          ],
          "note": "球门按从南到北的顺序通过。开门后接柱间过道与石像鬼走廊。到石像鬼走廊后可走南口回红城大厅北端拉杆，接通大厅直达捷径桥。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                36,
                148
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                148,
                137
              ],
              "note": ""
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "后篇",
      "routes": [
        {
          "title": "兔骑士巴纳伊与月光大剑",
          "sources": [
            "前1",
            "中1",
            "后3"
          ],
          "note": "先在猎颅之兽战前见到兔骑士。救人和三场助战都与最后回兔子洞领剑有关。",
          "steps": [
            {
              "kind": "point",
              "title": "兔子洞篝火旁的长椅",
              "guide": [
                [
                  53
                ]
              ],
              "note": "在猎颅之兽战前先与他交谈。",
              "start": "fire",
              "target": "53/11",
              "begin": [
                50,
                51
              ]
            },
            {
              "kind": "point",
              "title": "鱼市场篝火重逢",
              "guide": [
                [
                  91
                ]
              ],
              "note": "到鱼市场北侧的篝火房推进第二次对话。",
              "start": "fire",
              "target": "91/20",
              "begin": [
                8,
                8
              ]
            },
            {
              "kind": "walk",
              "title": "从河岸去自恋之兽门前救人",
              "guide": [
                [
                  31,
                  4
                ],
                [
                  108
                ]
              ],
              "note": "从篝火附近往东沿河道右缘进支路。战胜自恋之兽后先回头给他药草瓶，继续进 Boss 身后地图会错过。",
              "start": "fire",
              "target": "108/30",
              "begin": [
                87,
                49
              ]
            },
            {
              "kind": "point",
              "title": "熏烟之森的太阳之铠",
              "guide": [
                [
                  126
                ]
              ],
              "note": "回森林中段可以顺路取宝箱。救活兔骑士后，在班达斯奈奇、贾布加布、贾巴沃克三战分别召唤他并取胜。",
              "start": "fire",
              "target": "126/34",
              "begin": [
                87,
                13
              ]
            },
            {
              "kind": "walk",
              "title": "森林的助战书",
              "guide": [
                [
                  126,
                  1
                ],
                [
                  127
                ]
              ],
              "note": "从中段篝火向东进入空地，过雾门前读召唤书。",
              "start": "fire",
              "target": "127/32",
              "begin": [
                87,
                13
              ]
            },
            {
              "kind": "point",
              "title": "时计塔顶的助战书",
              "guide": [
                [
                  160
                ]
              ],
              "note": "塔顶密码为 1852。进巢穴迎战贾布加布前，先在塔顶召唤。",
              "target": "160/18"
            },
            {
              "kind": "point",
              "title": "河堤的助战书",
              "guide": [
                [
                  180
                ]
              ],
              "note": "在尸龙所在的河堤，先读召唤书再发起战斗。",
              "target": "180/3"
            },
            {
              "kind": "point",
              "title": "回兔子洞领月光大剑",
              "guide": [
                [
                  53
                ]
              ],
              "note": "三场助战完成后，回最初的长椅找巴纳伊领取月光大剑。",
              "start": "fire",
              "target": "53/11",
              "begin": [
                50,
                51
              ]
            }
          ]
        },
        {
          "title": "鱼市经港口去海龟餐厅",
          "sources": [
            "后1"
          ],
          "note": "从鱼市主街东端出发。餐厅位于海边最北端。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                25,
                26
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                26,
                27
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "胞子之森四个路口找希夏",
          "sources": [
            "后2"
          ],
          "note": "第一次从林道左上去十字路口，四次分别走左、下、右、上。回程从居所南口直接回林道。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                38,
                74
              ],
              "note": ""
            },
            {
              "kind": "point",
              "title": "芋虫居所的对话位置",
              "guide": [
                [
                  74
                ]
              ],
              "note": "走对第四个路口后，进居所与希夏交谈。",
              "target": "74/6"
            }
          ],
          "common": "胞子之森 · 穿过四个十字路口去芋虫居所"
        },
        {
          "title": "血池篝火、拷问女王与无名之森",
          "sources": [
            "中4",
            "后2"
          ],
          "note": "从血池上层走最西边的长桥下到底，穿池底雾门后接镜子。池底锁门首次需要万能钥匙。",
          "steps": [
            {
              "kind": "walk",
              "title": "从上层篝火到池底雾门",
              "guide": [
                [
                  37,
                  5
                ],
                [
                  65
                ]
              ],
              "note": "从上层篝火往西找长桥，再向南一路到底。进池底后继续向南，开锁门，在走廊西侧穿雾门。",
              "start": "fire",
              "target": "65/62",
              "begin": [
                23,
                16
              ]
            },
            {
              "kind": "walk",
              "title": "由池底的镜子进森林",
              "guide": [
                [
                  65,
                  0
                ],
                [
                  44
                ]
              ],
              "note": "击败女王后，调查房间左下的镜子。"
            },
            {
              "kind": "road",
              "pair": [
                44,
                45
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                45,
                57
              ],
              "note": "持列车票上车，或先击败列车长。车厢、夜鬼之崖和街区之间是单向行程。"
            }
          ]
        },
        {
          "title": "库因兰德：找普利凯特与莉耶芙",
          "sources": [
            "后2.5",
            "后3",
            "后4",
            "G2"
          ],
          "note": "先见赤之偶像，开启里侧走廊右端的门。领莉耶芙的戒指需要在牢里交谈后和平离开。",
          "steps": [
            {
              "kind": "walk",
              "title": "街区篝火去赤之房间",
              "guide": [
                [
                  57,
                  2
                ],
                [
                  165,
                  1
                ],
                [
                  168,
                  3
                ],
                [
                  169
                ]
              ],
              "note": "从城门进入，走城内左上去舞台里侧，再从深处进入赤之房间。左上镜子可开回街区的捷径。",
              "start": "fire",
              "target": "169/8",
              "begin": [
                8,
                82
              ]
            },
            {
              "kind": "walk",
              "title": "从赤之房间到妖精之牢",
              "guide": [
                [
                  169,
                  0
                ],
                [
                  168,
                  0
                ],
                [
                  170,
                  1
                ],
                [
                  60
                ]
              ],
              "note": "从赤之房间南口回里侧，改走最右侧已打开的门。过区域 Boss 后进监牢，在栅门前触发对话，再调查打开栅门。",
              "target": "60/3"
            }
          ]
        },
        {
          "title": "公爵宅地下室与无限食物",
          "sources": [
            "后4"
          ],
          "note": "首次从主厅绕东翼。食道中段可沿梯子下行，旁侧红格为须戴柴郡猫戒指的落差。胃袋有拉杆开篝火捷径桥，食殖器官西北口可单向打通回食道的捷径。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                41,
                82
              ],
              "note": ""
            },
            {
              "kind": "walk",
              "title": "食道进入胃袋并点亮篝火",
              "guide": [
                [
                  82,
                  2,
                  39,
                  33
                ],
                [
                  42
                ]
              ],
              "note": "从食道入口向下沿梯子到下层，走右侧下方通道进入胃袋并点亮篝火 (18, 22)。踏上标红的落差前须戴柴郡猫戒指。",
              "finish": "fire"
            },
            {
              "kind": "walk",
              "title": "胃袋绕行拉杆，打通篝火捷径桥",
              "guide": [
                [
                  42
                ]
              ],
              "note": "从胃袋篝火向南绕行东半区，经「前方，有拉杆。」助言到 (28, 20) 拉下拉杆，接通篝火右下 (21~23, 23) 的桥。",
              "start": "fire",
              "target": "42/2",
              "begin": [
                18,
                22
              ]
            },
            {
              "kind": "walk",
              "title": "经肠内至食殖器官，开回食道捷径并前往孕妇蛋糕",
              "guide": [
                [
                  42,
                  3
                ],
                [
                  84,
                  1
                ],
                [
                  83
                ]
              ],
              "note": "从胃袋东北口穿过肠内进入食殖器官。西北角 (3, 2) 出口穿回食道一次即可打通食道左下 (3, 25) 的直达捷径；一路向南穿过雾门 (22, 37) 迎战孕妇蛋糕。",
              "start": "fire",
              "target": "83/31",
              "begin": [
                18,
                22
              ]
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "G 结局 · 里线",
      "routes": [
        {
          "title": "小红帽：触发红之兽与十次对话",
          "sources": [
            "G1"
          ],
          "note": "进行度为 1 且 SEN ≤ 0 时从兔子洞进市街触发红之兽。随后趁各区事件仍在，传送到已点燃的篝火逐处交谈。下列是十个可选地点，遗漏时可在 NPC 搜索里找其余位置。",
          "steps": [
            {
              "kind": "point",
              "title": "市街北区触发红之兽",
              "guide": [
                [
                  2
                ]
              ],
              "note": "从介绍所进入市街北区时触发这一段，先确认进行度和 SEN。",
              "rule": "low",
              "target": "2/58"
            },
            {
              "kind": "point",
              "title": "兔子洞",
              "guide": [
                [
                  53
                ]
              ],
              "note": "篝火附近，进行度达到 3 后离开。",
              "rule": "low",
              "target": "53/66"
            },
            {
              "kind": "point",
              "title": "利德尔墓地",
              "guide": [
                [
                  33
                ]
              ],
              "note": "传送到墓地篝火，找她说完本地对话。",
              "rule": "low",
              "target": "33/23"
            },
            {
              "kind": "point",
              "title": "茸村",
              "guide": [
                [
                  39
                ]
              ],
              "note": "从村中篝火开始找。",
              "rule": "low",
              "target": "39/153"
            },
            {
              "kind": "point",
              "title": "熏烟之森",
              "guide": [
                [
                  126
                ]
              ],
              "note": "到森林中段的篝火。",
              "rule": "low",
              "target": "126/54"
            },
            {
              "kind": "point",
              "title": "比林斯门鱼市场",
              "guide": [
                [
                  91
                ]
              ],
              "note": "进鱼市场北侧的篝火房。",
              "rule": "low",
              "target": "91/22"
            },
            {
              "kind": "point",
              "title": "屠宰场",
              "guide": [
                [
                  95
                ]
              ],
              "note": "在篝火房里交谈。",
              "rule": "low",
              "target": "95/35"
            },
            {
              "kind": "point",
              "title": "里彭大圣堂",
              "guide": [
                [
                  34
                ]
              ],
              "note": "到大圣堂的篝火区。",
              "rule": "low",
              "target": "34/74"
            },
            {
              "kind": "point",
              "title": "卡罗尔川",
              "guide": [
                [
                  31
                ]
              ],
              "note": "从河岸篝火出发。",
              "rule": "low",
              "target": "31/82"
            },
            {
              "kind": "point",
              "title": "牛津学院",
              "guide": [
                [
                  9
                ]
              ],
              "note": "在学院门外找她。",
              "rule": "low",
              "target": "9/47"
            },
            {
              "kind": "point",
              "title": "心脏的庭园",
              "guide": [
                [
                  35
                ]
              ],
              "note": "从庭园南侧篝火出发。",
              "rule": "low",
              "target": "35/72"
            }
          ]
        },
        {
          "title": "爱丽丝的六处回忆",
          "sources": [
            "G2"
          ],
          "note": "SEN ≤ 0 时调查六处火焰。各站可从已点燃的篝火分别出发，茶会放在最后方便接里线。",
          "steps": [
            {
              "kind": "point",
              "title": "卡罗尔川 · 篝火南侧",
              "guide": [
                [
                  31
                ]
              ],
              "note": "从河岸篝火向南，调查角落的火焰。",
              "start": "fire",
              "rule": "low",
              "target": "31/83",
              "begin": [
                87,
                49
              ]
            },
            {
              "kind": "walk",
              "title": "红城 · 槌球场右上",
              "guide": [
                [
                  36,
                  1
                ],
                [
                  135,
                  2,
                  29,
                  16
                ],
                [
                  148,
                  2
                ],
                [
                  134
                ]
              ],
              "note": "从红城正门经大厅、二楼东翼进入球场，往最右上角走。",
              "start": "fire",
              "rule": "low",
              "target": "134/27",
              "begin": [
                11,
                24
              ]
            },
            {
              "kind": "walk",
              "title": "牛津学院 · 雕像后的隐藏房",
              "guide": [
                [
                  9,
                  1
                ],
                [
                  9,
                  2
                ],
                [
                  155,
                  2,
                  60,
                  22
                ],
                [
                  155
                ]
              ],
              "note": "从门外篝火出发，戴伊迪丝的戒指穿过外门，再往北进校舍。在右侧雕像间进隐藏房，往北找火焰。",
              "start": "fire",
              "rule": "low",
              "target": "155/77",
              "begin": [
                5,
                83
              ]
            },
            {
              "kind": "walk",
              "title": "库因兰德 · 城内右帐篷",
              "guide": [
                [
                  57,
                  2
                ],
                [
                  165,
                  4
                ],
                [
                  174
                ]
              ],
              "note": "从街区向北进城，选右边的马戏团小屋。",
              "start": "fire",
              "rule": "low",
              "target": "174/6",
              "begin": [
                8,
                82
              ]
            },
            {
              "kind": "point",
              "title": "叹息的海边 · 篝火南侧",
              "guide": [
                [
                  26
                ]
              ],
              "note": "由海边篝火向南。",
              "start": "fire",
              "rule": "low",
              "target": "26/30",
              "begin": [
                16,
                37
              ]
            },
            {
              "kind": "point",
              "title": "永不终焉的茶会 · 桌上",
              "guide": [
                [
                  156
                ]
              ],
              "note": "从篝火向北到茶桌旁，调查桌上的火焰。",
              "start": "fire",
              "rule": "low",
              "target": "156/44",
              "begin": [
                31,
                35
              ]
            }
          ]
        },
        {
          "title": "从新周目水晶到少女的噩梦",
          "sources": [
            "G2",
            "G3"
          ],
          "note": "先取得莉耶芙的戒指，收齐六处回忆，并完成至少十次小红帽对话。开新周目会重置世界进度。",
          "steps": [
            {
              "kind": "point",
              "title": "图书室左上的水晶",
              "guide": [
                [
                  101
                ]
              ],
              "note": "达成可开启新周目的结局后调查水晶。保留开场剧情，选三位爱丽丝时按取消，再选「爱丽丝·利德尔」。",
              "target": "101/11"
            },
            {
              "kind": "walk",
              "title": "从噩梦入口到篝火",
              "guide": [
                [
                  49,
                  0
                ],
                [
                  178
                ]
              ],
              "note": "进入少女的噩梦后往北，从顶部转移到下一间，在那里点火。",
              "finish": "fire"
            },
            {
              "kind": "walk",
              "title": "从篝火到阵营选择",
              "guide": [
                [
                  178,
                  1
                ],
                [
                  273,
                  1,
                  15,
                  7
                ],
                [
                  194
                ]
              ],
              "note": "从篝火向北经过守门事件。进入岔路后继续向前，选择「站在小红帽这里」走 G 线。",
              "start": "fire",
              "target": "194/8",
              "begin": [
                21,
                25
              ]
            },
            {
              "kind": "walk",
              "title": "河堤至终战",
              "guide": [
                [
                  194,
                  2
                ],
                [
                  193,
                  0
                ],
                [
                  179
                ]
              ],
              "note": "小红帽分支从北口到河堤，调查爱丽丝后由剧情送入终战。另一分支的北口落点不同。",
              "target": "179/3"
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "DLC1 · 腐死海",
      "routes": [
        {
          "title": "从鱼市场下潜，到海象的住所",
          "sources": [
            "海1",
            "海2"
          ],
          "note": "从港口到海边，再分辨海底岔路。第一次走西侧横向通道去找海象。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                25,
                26
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                26,
                28
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                28,
                125
              ],
              "note": ""
            },
            {
              "kind": "point",
              "title": "海象的住所与升降机",
              "guide": [
                [
                  125
                ]
              ],
              "note": "在住所和希伏契交谈。去船之墓场要乘房间左侧的升降机。",
              "target": "125/10"
            }
          ]
        },
        {
          "title": "船之墓场、幽冥号与秘密姬",
          "sources": [
            "海2"
          ],
          "note": "首次经过客船两侧的不同出口。取到船群捷径后，可少绕一次客船。海象的戒指用于深海支线。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                125,
                11
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                11,
                14
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                14,
                139
              ],
              "note": ""
            },
            {
              "kind": "walk",
              "title": "从深海到为公主建造的家",
              "guide": [
                [
                  139,
                  1
                ],
                [
                  141,
                  1
                ],
                [
                  196,
                  1
                ],
                [
                  197
                ]
              ],
              "note": "沿深海去底部的战场，经北面的入口进屋，再进里间。海象雕像的后续互动需要低 SEN。",
              "target": "197/4"
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "DLC2 · 混沌迷宫",
      "routes": [
        {
          "title": "迷宫双入口、梅贝尔与古王",
          "sources": [
            "混1",
            "混2"
          ],
          "note": "两种入口选一。女王城堡侧先走通，才能从大厅南口反向返回。迷宫楼层随机生成，进迷宫后按深度寻找 Boss 房。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                101,
                202
              ],
              "note": "入口一：从图书室下地牢再进大厅，游戏进行度至少为 1。"
            },
            {
              "kind": "road",
              "pair": [
                165,
                202
              ],
              "note": "入口二：已在女王城堡时，从右上角的通道直达同一座大厅。"
            },
            {
              "kind": "point",
              "title": "大厅北门初遇梅贝尔",
              "guide": [
                [
                  202
                ]
              ],
              "note": "调查北门与梅贝尔交谈。之后再次调查，选择潜入混沌迷宫。本周目的初遇也关系到 DLC3 雪园入口。",
              "target": "202/10"
            },
            {
              "kind": "point",
              "title": "深度 9 后找古王",
              "guide": [
                [
                  271
                ]
              ],
              "note": "达到深度 9 后，前往随后出现的 Boss 房。地图定位的是房内事件，随机楼层之间没有固定走法。",
              "target": "271/11"
            }
          ]
        },
        {
          "title": "入口篝火去死灰复燃",
          "sources": [
            "混2",
            "混3"
          ],
          "note": "这是大厅左侧的连战门。迷宫达到深度 1 后，回入口篝火找梅贝尔。",
          "steps": [
            {
              "kind": "point",
              "title": "回入口篝火与梅贝尔交谈",
              "guide": [
                [
                  202
                ]
              ],
              "note": "从大厅篝火到梅贝尔的位置，再向左找门。",
              "start": "fire",
              "target": "202/30",
              "begin": [
                18,
                11
              ]
            },
            {
              "kind": "walk",
              "title": "从左门进入挑战",
              "guide": [
                [
                  202,
                  2
                ],
                [
                  408
                ]
              ],
              "note": "首次开门时让 SEN 达到 31 或以上，再调查门并选择「挑战」。战斗区域内的骷髅可送你撤退。"
            },
            {
              "kind": "point",
              "title": "连战尽头见梅贝尔",
              "guide": [
                [
                  408
                ]
              ],
              "note": "逐段向北挑战。终战获胜后可在这里处理奖励与回程。",
              "target": "408/5"
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "DLC3 · 看护墓地",
      "routes": [
        {
          "title": "卡罗尔川登船进雪园",
          "sources": [
            "雪1"
          ],
          "note": "存档需已达成 G 结局，本周目还要先见过迷宫北门的梅贝尔。布莱克维尔的信件用于救人，可以单独回收。",
          "steps": [
            {
              "kind": "point",
              "title": "可选：在圣堂收医师的信",
              "guide": [
                [
                  34
                ]
              ],
              "note": "先在解闷之兽战前和市街医师交谈，再于进行度 10 前在圣堂找她。进行度达到 10 后回此处拾信。",
              "start": "fire",
              "target": "34/190",
              "begin": [
                48,
                9
              ]
            },
            {
              "kind": "road",
              "pair": [
                31,
                304
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                304,
                310
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "初访墓地：从病房开动升降棺",
          "sources": [
            "雪1",
            "雪2"
          ],
          "note": "先步行上四楼。大厅右上的铁棺由四楼拉杆控制。拉杆旁还要和兰洁莉娜交谈，三楼火种用得到。",
          "steps": [
            {
              "kind": "walk",
              "title": "从篝火走初访的楼梯",
              "guide": [
                [
                  310,
                  0
                ],
                [
                  312,
                  3
                ],
                [
                  313,
                  1
                ],
                [
                  316,
                  1
                ],
                [
                  319,
                  1
                ],
                [
                  321
                ]
              ],
              "note": "病房左下出门，走大厅东南的楼梯。初访遇追踪时，可一直往右上楼；也可先进北侧小屋，按「不要动」的提示等，再出门。之后从二、三楼的楼梯继续向上。",
              "start": "fire",
              "target": "321/2",
              "begin": [
                14,
                11
              ]
            },
            {
              "kind": "point",
              "title": "四楼柱子旁的兰洁莉娜",
              "guide": [
                [
                  321
                ]
              ],
              "note": "拉杆旁找天使对话。选择「不用你救」或取消会得到祝福；选择「想被拯救」会死亡。",
              "target": "321/22"
            }
          ],
          "common": "看护墓地 · 开动升降棺"
        },
        {
          "title": "四枚提灯火种与大厅北路",
          "sources": [
            "雪2",
            "雪3"
          ],
          "note": "先拉四楼拉杆并和天使交谈。从已启动的升降棺出发，先取二至四楼的三枚，再点灯上五楼。",
          "steps": [
            {
              "kind": "walk",
              "title": "第一枚 · 二楼博士桌角",
              "guide": [
                [
                  317,
                  1
                ],
                [
                  316,
                  3,
                  33,
                  8
                ],
                [
                  318
                ]
              ],
              "note": "棺内选二楼再开门。进棺口右侧较近的房间，到博士这边的桌角调查。",
              "target": "318/39"
            },
            {
              "kind": "walk",
              "title": "第二枚 · 三楼血瀑布",
              "guide": [
                [
                  318,
                  0,
                  10,
                  19
                ],
                [
                  316,
                  2
                ],
                [
                  317,
                  2
                ],
                [
                  319,
                  4,
                  62,
                  8
                ],
                [
                  320
                ]
              ],
              "note": "原门返回二楼，乘棺到三楼，进偏右通往瀑布一侧的门。与从四楼过来的天使对话后，在瀑布下拾取。",
              "target": "320/126"
            },
            {
              "kind": "walk",
              "title": "第三枚 · 四楼第三间房",
              "guide": [
                [
                  320,
                  1,
                  43,
                  39
                ],
                [
                  319,
                  2
                ],
                [
                  317,
                  3
                ],
                [
                  321,
                  3
                ],
                [
                  324
                ]
              ],
              "note": "从瀑布一侧南门退回，乘棺选四楼，沿走廊去右端的房间，调查房内北侧。",
              "target": "324/17"
            },
            {
              "kind": "walk",
              "title": "先回一楼点三盏灯",
              "guide": [
                [
                  324,
                  0
                ],
                [
                  321,
                  2
                ],
                [
                  317,
                  0
                ],
                [
                  312
                ]
              ],
              "note": "出房乘棺回一楼。走到大厅中央，分别用火种点亮三盏灯，再从右上回到棺内。",
              "target": "312/56"
            },
            {
              "kind": "walk",
              "title": "第四枚 · 五楼穿战场到墓地",
              "guide": [
                [
                  312,
                  2
                ],
                [
                  317,
                  4
                ],
                [
                  325,
                  0
                ],
                [
                  326,
                  0
                ],
                [
                  327
                ]
              ],
              "note": "三灯亮后选五楼。循环走廊上下走过两个路口再横走，或见「右」的助言后往右出图。穿过战场，到墓地北端拾取火种。",
              "target": "327/2"
            },
            {
              "kind": "walk",
              "title": "回大厅点第四盏灯",
              "guide": [
                [
                  327,
                  0
                ],
                [
                  310,
                  0
                ],
                [
                  312
                ]
              ],
              "note": "拾取火种会送回病房。从左下出门，到大厅中央补上最后一盏，北侧地面才接通。",
              "target": "312/56"
            }
          ],
          "common": "看护墓地 · 集齐四枚火种，开大厅北路"
        },
        {
          "title": "四灯之后：弗洛伦斯与雪道",
          "sources": [
            "雪3"
          ],
          "note": "四盏灯点亮后出发。想救弗洛伦斯并在最终战召唤她，先准备布莱克维尔的信件。",
          "steps": [
            {
              "kind": "walk",
              "title": "从灯台北路去护士的呼唤",
              "guide": [
                [
                  312,
                  5
                ],
                [
                  328
                ]
              ],
              "note": "第四盏灯亮后，穿过大厅北侧新接通的地板和隐藏楼梯。沿走廊往北，在雾门后迎战护士的呼唤。",
              "target": "328/24"
            },
            {
              "kind": "walk",
              "title": "进最深处，把信交给弗洛伦斯",
              "guide": [
                [
                  328,
                  0
                ],
                [
                  329
                ]
              ],
              "note": "从护士的呼唤所在走廊继续往北。战胜初代医院长，持有布莱克维尔的信件时选「给她信」，可在终幕召唤她。",
              "target": "329/112"
            },
            {
              "kind": "walk",
              "title": "原路折返找假天使",
              "guide": [
                [
                  329,
                  0,
                  15,
                  29
                ],
                [
                  328
                ]
              ],
              "note": "要接假天使支线，战后先往南回护士的呼唤所在的长廊，再与兰洁莉娜交谈两次，可选择挑战。若留下院长且未救赎她，先用篝火或乘升降机可能触发复仇。",
              "target": "328/56"
            },
            {
              "kind": "walk",
              "title": "回最深处乘升降机去牢狱",
              "guide": [
                [
                  328,
                  0
                ],
                [
                  329,
                  2
                ],
                [
                  330,
                  0
                ],
                [
                  348
                ]
              ],
              "note": "从假天使处沿走廊向北，再次进入最深处。走院长身后的北口乘升降机，出口在远隔的牢狱。"
            },
            {
              "kind": "road",
              "pair": [
                348,
                331
              ],
              "note": ""
            }
          ]
        }
      ],
      "common": false
    },
    {
      "name": "DLC3 · 雪国与终幕",
      "routes": [
        {
          "title": "雪崩之森北线：狮子之砦",
          "sources": [],
          "note": "雪道出发，经白之海滨进入雪崩之森。选择莱登阵营后走北线，经长雪原汇入无风之谷。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                331,
                332
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                332,
                333
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                333,
                335
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                335,
                336
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                336,
                343
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "雪崩之森南线：独角兽之森",
          "sources": [],
          "note": "从雪崩之森选尤妮丝阵营，沿南线经疯狂山脉。紫夜在山体左侧岔路，两条阵营线在无风之谷汇合。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                333,
                334
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                334,
                338
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                338,
                343
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "无风之谷到冬之钟：暗道与屋顶",
          "sources": [],
          "note": "先过吊桥。白之门正门能走时直接进街区；正门被毁时，从右端暗道上屋顶。在街区可面朝上调查楼梯上下屋顶，两条路径在决斗场前汇合。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                343,
                339
              ],
              "note": ""
            },
            {
              "kind": "walk",
              "title": "正门已毁时走右侧暗道",
              "guide": [
                [
                  339,
                  2
                ],
                [
                  345,
                  1
                ],
                [
                  409
                ]
              ],
              "note": "面朝上调查隐藏入口两次进入暗道。先处理伪装成白灵的噩梦灵，再拉上方拉杆，沿梯子走左边出口到屋顶。"
            },
            {
              "kind": "walk",
              "title": "从屋顶回街区地面",
              "guide": [
                [
                  409,
                  0
                ],
                [
                  347
                ]
              ],
              "note": "面朝上调查屋顶楼梯回南段地面；正门仍开放时也可直接到这个区域。"
            },
            {
              "kind": "road",
              "pair": [
                347,
                351
              ],
              "note": ""
            },
            {
              "kind": "road",
              "pair": [
                351,
                353
              ],
              "note": ""
            }
          ]
        },
        {
          "title": "白之城下街：收藏库、圣堂与白之庭",
          "sources": [],
          "note": "从城下街篝火上屋顶进支线通道，可分别通往收藏库（卡纳奇）、西侧屋顶北端的圣堂（格尔达与雪人）以及锁门后的白之庭（黑骑士琳达梅尔）。",
          "steps": [
            {
              "kind": "walk",
              "title": "从篝火上屋顶，进支线通道暗门找卡纳奇",
              "guide": [
                [
                  347,
                  3
                ],
                [
                  409,
                  2
                ],
                [
                  346,
                  0
                ],
                [
                  359
                ]
              ],
              "note": "从南段篝火出发，面朝上调查室内楼梯上屋顶，走左侧通道口进支线通道。在北墙偏左（助言西侧）面朝上调查暗门两次进收藏库，建议劝他折返，并注意铁栅栏前的松动木板。",
              "start": "fire",
              "target": "359/2",
              "begin": [
                8,
                78
              ]
            },
            {
              "kind": "walk",
              "title": "由支线通道西口经西侧屋顶去圣堂",
              "guide": [
                [
                  359,
                  0
                ],
                [
                  346,
                  3
                ],
                [
                  410,
                  0
                ],
                [
                  357
                ]
              ],
              "note": "从收藏库南口回支线通道，走西口进入西侧屋顶南段（无需钥匙），一路向北进圣堂门。注意地面层的门无法进入圣堂。",
              "target": "357/6"
            },
            {
              "kind": "walk",
              "title": "原路回支线通道，用万能钥匙开锁门进白之庭",
              "guide": [
                [
                  357,
                  0
                ],
                [
                  410,
                  3
                ],
                [
                  346,
                  1
                ],
                [
                  350
                ]
              ],
              "note": "从圣堂南门沿西侧屋顶南段返回支线通道，在东南侧用万能钥匙开锁门，南下到底进白之庭，穿雾门迎战黑骑士琳达梅尔。",
              "target": "350/6"
            }
          ]
        },
        {
          "title": "冬之钟：酒窖、玩偶房与利德尔家",
          "sources": [],
          "note": "从冬之钟篝火出发。大厅共有五间支室，西南侧为酒窖可拿海兰里斯酒，其余四间为玩偶房；东侧长廊北墙蓝门通往利德尔家剧情。",
          "steps": [
            {
              "kind": "walk",
              "title": "从冬之钟篝火去西南酒窖见梅贝尔",
              "guide": [
                [
                  353,
                  0
                ],
                [
                  375
                ]
              ],
              "note": "从大厅东侧篝火向左穿过中央大厅，进西南侧的酒窖门，与梅贝尔交谈可获海兰里斯酒。大厅其余四间门内为可调查的玩偶房。",
              "start": "fire",
              "target": "375/5",
              "begin": [
                53,
                55
              ]
            },
            {
              "kind": "walk",
              "title": "返回大厅，去东侧长廊的利德尔家蓝门",
              "guide": [
                [
                  375,
                  0
                ],
                [
                  353,
                  2
                ],
                [
                  356,
                  0
                ],
                [
                  378
                ]
              ],
              "note": "从酒窖南口回大厅，走右上出口进入东侧长廊，调查北墙蓝色房门进入利德尔家剧情。"
            }
          ]
        },
        {
          "title": "冬之钟王座到 H 结局",
          "sources": [],
          "note": "从冬之钟篝火出发。王座前有利德尔家的剧情。跟梅贝尔牵手后进入终幕，想做召唤支线应先完成对应人物事件。",
          "steps": [
            {
              "kind": "road",
              "pair": [
                353,
                361
              ],
              "note": "从大厅右上穿东侧长廊，处理利德尔家的剧情后继续向右，到下一间的中央入口进王座。"
            },
            {
              "kind": "walk",
              "title": "在王座左侧牵手",
              "guide": [
                [
                  361,
                  1
                ],
                [
                  362
                ]
              ],
              "note": "在王座左侧调查梅贝尔，确认「牵手」。沿地下台阶随剧情前进，到人偶房后从下方的门离开。"
            },
            {
              "kind": "walk",
              "title": "从人偶房穿过狭窄走廊",
              "guide": [
                [
                  364,
                  1
                ],
                [
                  369,
                  1
                ],
                [
                  370
                ]
              ],
              "note": "人偶房的栅栏门可反复调查，离开走南口。进入狭廊后转向右侧出口，到最后的篝火。",
              "finish": "fire"
            },
            {
              "kind": "walk",
              "title": "从最后的篝火上舞台",
              "guide": [
                [
                  370,
                  0
                ],
                [
                  371,
                  0
                ],
                [
                  372,
                  0
                ],
                [
                  373
                ]
              ],
              "note": "篝火旁可确认已解锁的梦灵。走篝火正上方的门，穿通道到舞台，靠近并调查人偶。",
              "start": "fire",
              "target": "373/2",
              "begin": [
                11,
                12
              ]
            },
            {
              "kind": "walk",
              "title": "推进终战并达成 H 结局",
              "guide": [
                [
                  373,
                  1
                ],
                [
                  374
                ]
              ],
              "note": "按人偶事件继续到最终战。击败暗黑舞台装置古兰·吉涅尔进入 H 结局。战前献上灵魂或战败后放弃会结束游戏。"
            }
          ]
        }
      ],
      "common": false
    }
  ],
  "sources": {
    "前1": {
      "name": "前篇 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/162744376"
    },
    "前2": {
      "name": "前篇 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/162802154"
    },
    "前3": {
      "name": "前篇 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/162849438"
    },
    "中1": {
      "name": "中篇 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/162932621"
    },
    "中2": {
      "name": "中篇 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/162966711"
    },
    "中3": {
      "name": "中篇 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163103705"
    },
    "中4": {
      "name": "中篇 4",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163117528"
    },
    "后1": {
      "name": "后篇 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163171774"
    },
    "后2": {
      "name": "后篇 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163188927"
    },
    "后2.5": {
      "name": "后篇 2.5",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163516442"
    },
    "后3": {
      "name": "后篇 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/163910518"
    },
    "后4": {
      "name": "后篇 4",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164233823"
    },
    "G1": {
      "name": "G 结局 · 里线 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164322023"
    },
    "G2": {
      "name": "G 结局 · 里线 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164406505"
    },
    "G3": {
      "name": "G 结局 · 里线 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164690587"
    },
    "海1": {
      "name": "牡蛎的腐死海 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164767993"
    },
    "海2": {
      "name": "牡蛎的腐死海 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/164910810"
    },
    "混1": {
      "name": "混沌迷宫 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/165655686"
    },
    "混2": {
      "name": "混沌迷宫 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/165745897"
    },
    "混3": {
      "name": "混沌迷宫 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/165955557"
    },
    "雪1": {
      "name": "克里米亚看护墓地 1",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/165974230"
    },
    "雪2": {
      "name": "克里米亚看护墓地 2",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/166039766"
    },
    "雪3": {
      "name": "克里米亚看护墓地 3",
      "url": "https://www.xiaoheihe.cn/app/bbs/link/168245289"
    }
  }
}
};
