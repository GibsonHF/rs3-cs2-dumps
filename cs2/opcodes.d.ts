// Need to be defined for the typescript compiler
interface Boolean { }
interface Function { }
interface Number { }
interface Object { }
interface RegExp { }
interface String { }
interface IArguments { }
interface BigInt { }
interface Symbol { }
interface Array<T> { [Symbol.iterator](): any; }
declare var Symbol: { readonly iterator: unique symbol };

// Language constructs
declare class BoundFunction { }
declare function operator(op: string, ...values:any[]): any;
declare function callback(): BoundFunction;
declare function callback<T extends (...args: any[]) => any>(fn: T, ...args: T extends (...args: (infer ARGS)[]) => any ? ARGS : never): BoundFunction;
declare function comp(interf: number, element: number): component;
declare function comprel(interf: number, elementrel: number): component;
declare function pos(level: number, chunkx:number, chunkz:number, subx:number, subz:number): coordgrid;
declare function stack(...args: any[]): any;

// Compiler intrinsics
declare function varbittable(): string;
declare function opnametoid(string0: string): number;
declare function call0(int0: number): void;
declare function call1(int0: number): void;
declare function getvar0(int0: number): void;
declare function getvar1(int0: number): void;
declare function getvar2(int0: number): void;
declare function getvarother0(int0: number): void;
declare function getvarother1(int0: number): void;
declare function getvarother2(int0: number): void;
declare function setvar0(int0: number): void;
declare function setvar1(int0: number): void;
declare function setvar2(int0: number): void;
declare function op(int0: number): void;

// Clientscript types
type int = number
type type_2 = number
type quest = number
type questhelp = number
type cursor = number
type seq = number
type colour = number
type loc_shape = number
type component = number
type idkit = number
type midi = number
type npc_mode = number
type namedobj = number
type synth = number
type type_15 = number
type area = number
type stat = number
type npc_stat = number
type writeinv = number
type mesh = number
type maparea = number
type coordgrid = number
type graphic = number
type chatphrase = number
type fontmetrics = number
type cs2enum = number
type type_27 = number
type jingle = number
type chatcat = number
type loc = number
type model = number
type npc = number
type obj = number
type player_uid = number
type type_35 = BigInt
type spotanim = number
type npc_uid = number
type inv = number
type texture = number
type category = number
type char = number
type laser = number
type bas = number
type type_45 = number
type collision_geometry = number
type physics_model = number
type physics_control_modifier = number
type clanhash = BigInt
type coordfine = string
type cutscene = number
type itemcode = number
type type_54 = number
type mapsceneicon = number
type clanforumqfc = BigInt
type vorbis = number
type verify_object = number
type mapelement = number
type categorytype = number
type social_network = number
type hitmark = number
type package = number
type particle_effector = number
type type_65 = number
type particle_emitter = number
type plogtype = number
type unsigned_int = number
type skybox = number
type skydecor = number
type hash64 = BigInt
type inputtype = number
type struct = number
type dbrow = number
type type_75 = number
type type_76 = number
type type_77 = number
type type_78 = number
type type_79 = number
type type_80 = number
type type_81 = number
type type_83 = number
type type_84 = number
type type_85 = number
type type_86 = number
type type_87 = number
type type_88 = number
type gwc_platform = number
type type_90 = number
type type_91 = number
type type_92 = number
type type_93 = number
type bug_template = number
type billing_auth_flag = number
type account_feature_flag = number
type interface = number
type toplevelinterface = number
type overlayinterface = number
type clientinterface = number
type movespeed = number
type material = number
type seqgroup = number
type temp_hiscore = number
type temp_hiscore_length_type = number
type temp_hiscore_display_type = number
type temp_hiscore_contribute_result = number
type audiogroup = number
type audiomixbuss = number
type long = BigInt
type crm_channel = number
type http_image = number
type pop_up_display_behaviour = number
type poll = number
type type_115 = BigInt
type type_116 = BigInt
type pointlight = number
type player_group = number
type player_group_status = number
type player_group_invite_result = number
type player_group_modify_result = number
type player_group_join_or_create_result = number
type player_group_affinity_modify_result = number
type player_group_delta_type = number
type client_type = number
type telemetry_interval = number
type type_127 = number
type type_128 = number
type type_129 = number
type type_130 = number
type achievement = number
type stylesheet = number
type type_138 = number
type type_200 = number
type type_201 = number
type type_202 = number
type type_203 = number
type type_204 = number
type type_205 = number
type type_206 = number
type type_207 = number
type type_208 = number
type var_reference = number
type unknown_int = number
type unknown_long = BigInt
type unknown_string = string
type scriptref = number
type scriptsubref = number

// VM opcodes (scrambled_id -> canonical_id -> name)
declare function BRANCH(...args: any[]): any; // 162 -> 6
declare function BRANCH_NOT(...args: any[]): any; // 2023 -> 7
declare function BRANCH_EQUALS(...args: any[]): any; // 58 -> 8
declare function BRANCH_LESS_THAN(...args: any[]): any; // 1141 -> 9
declare function BRANCH_GREATER_THAN(...args: any[]): any; // 1697 -> 10
declare function RETURN(...args: any[]): any; // 282 -> 21
declare function BRANCH_LESS_THAN_OR_EQUALS(...args: any[]): any; // 473 -> 31
declare function BRANCH_GREATER_THAN_OR_EQUALS(...args: any[]): any; // 165 -> 32
declare function PUSH_INT_LOCAL(): type_501; // 1022 -> 33
declare function POP_INT_LOCAL(int0: type_501): any; // 77 -> 34
declare function PUSH_STRING_LOCAL(): string; // 75 -> 35
declare function POP_STRING_LOCAL(string0: string): any; // 1933 -> 36
declare function JOIN_STRING(...args: any[]): any; // 1751 -> 37
declare function GOSUB_WITH_PARAMS(...args: any[]): any; // 2156 -> 40
declare function PUSH_VAR(...args: any[]): any; // 1608 -> 42
declare function POP_VAR(...args: any[]): any; // 1115 -> 43
declare function push_array(int0: int): type_501; // 566 -> 45
declare function pop_array(int0: int, int1: type_501): any; // 1805 -> 46
declare function SWITCH(int0: type_501): any; // 201 -> 51
declare function CC_CREATE(int0: component, int1: type_501, int2: int): any; // 373 -> 150
declare function CC_DELETEALL(int0: component): any; // 1045 -> 152
declare function BASECOLOUR(int0: type_501, int1: int): any; // 776 -> 404
declare function CC_SETPOSITION(int0: int, int1: int, int2: int, int3: int): any; // 1631 -> 1000
declare function CC_SETSIZE(int0: int, int1: int, int2: type_501, int3: type_501): any; // 1126 -> 1001
declare function CC_SETHIDE(int0: boolean): any; // 806 -> 1003
declare function CC_SETCOLOUR(int0: int): any; // 2064 -> 1101
declare function CC_SETFILL(int0: type_501): any; // 1405 -> 1102
declare function CC_SETTRANS(int0: int): any; // 2163 -> 1103
declare function CC_SETGRAPHIC(int0: graphic): any; // 713 -> 1105
declare function CC_SET2DANGLE(int0: int): any; // 1074 -> 1106
declare function CC_SETTILING(int0: boolean): any; // 2311 -> 1107
declare function CC_SETMODEL(int0: model): any; // 78 -> 1108
declare function CC_SETMODELANGLE(int0: int, int1: int, int2: int, int3: int, int4: int, int5: int): any; // 49 -> 1109
declare function CC_SETMODELANIM(int0: seq): any; // 1351 -> 1110
declare function CC_SETTEXT(string0: string): any; // 829 -> 1112
declare function CC_SETTEXTFONT(int0: fontmetrics): any; // 129 -> 1113
declare function CC_SETTEXTALIGN(int0: int, int1: int, int2: int): any; // 1263 -> 1114
declare function CC_SETTEXTSHADOW(int0: boolean): any; // 659 -> 1115
declare function CC_SETVFLIP(int0: boolean): any; // 1546 -> 1118
declare function CC_SETHFLIP(int0: boolean): any; // 1267 -> 1119
declare function CC_SETPLAYERMODEL_SELF(...args: any[]): any; // 2291 -> 1211
declare function CC_SETOP(int0: int, string0: string): any; // 350 -> 1300
declare function CC_SETDRAGGABLE(int0: component, int1: int): any; // 1878 -> 1301
declare function CC_SETDRAGRENDERBEHAVIOUR(int0: type_501): any; // 553 -> 1302
declare function CC_SETDRAGDEADZONE(int0: int): any; // 76 -> 1303
declare function CC_SETDRAGDEADTIME(int0: type_501): any; // 1572 -> 1304
declare function CC_SETOPBASE(string0: string): any; // 1568 -> 1305
declare function CC_SETONCLICK(int0: type_501, unknown: any): any; // 1466 -> 1400
declare function CC_SETONHOLD(int0: type_501, unknown: any): any; // 1973 -> 1401
declare function CC_SETONRELEASE(int0: type_501, unknown: any): any; // 1011 -> 1402
declare function CC_SETONMOUSEOVER(int0: type_501, unknown: any): any; // 807 -> 1403
declare function CC_SETONMOUSELEAVE(int0: type_501, unknown: any): any; // 1385 -> 1404
declare function CC_SETONDRAG(int0: type_501, unknown: any): any; // 1465 -> 1405
declare function CC_SETONTIMER(int0: type_501, unknown: any): any; // 270 -> 1408
declare function CC_SETONOP(int0: type_501, unknown: any): any; // 2225 -> 1409
declare function CC_SETONDRAGCOMPLETE(int0: type_501, unknown: any): any; // 2222 -> 1410
declare function CC_SETONVARCTRANSMIT(int0: type_501, unknown: any): any; // 931 -> 1428
declare function CC_GETX(): int; // 1003 -> 1500
declare function CC_GETY(): int; // 1020 -> 1501
declare function CC_GETLAYER(): component; // 927 -> 1505
declare function CC_GETID(): int; // 1597 -> 1702
declare function IF_SETPOSITION(int0: int, int1: int, int2: int, int3: int, int4: component): any; // 2287 -> 2000
declare function IF_SETSIZE(int0: int, int1: int, int2: int, int3: int, int4: component): any; // 1612 -> 2001
declare function IF_SETHIDE(int0: boolean, int1: component): any; // 206 -> 2003
declare function IF_SETNOCLICKTHROUGH(int0: type_501, int1: component): any; // 551 -> 2005
declare function IF_SETSCROLLPOS(int0: int, int1: int, int2: component): any; // 808 -> 2100
declare function IF_SETCOLOUR(int0: int, int1: component): any; // 218 -> 2101
declare function IF_SETFILL(int0: type_501, int1: type_501): any; // 1745 -> 2102
declare function IF_SETTRANS(int0: int, int1: component): any; // 1195 -> 2103
declare function IF_SETGRAPHIC(int0: graphic, int1: component): any; // 101 -> 2105
declare function IF_SETMODEL(int0: model, int1: component): any; // 2022 -> 2108
declare function IF_SETMODELANGLE(int0: int, int1: int, int2: int, int3: int, int4: int, int5: int, int6: component): any; // 646 -> 2109
declare function IF_SETMODELANIM(int0: seq, int1: component): any; // 900 -> 2110
declare function IF_SETTEXT(string0: string, int0: number): any; // 2326 -> 2112
declare function IF_SETTEXTFONT(int0: fontmetrics, int1: component): any; // 1111 -> 2113
declare function IF_SETOUTLINE(int0: type_501, int1: component): any; // 2228 -> 2116
declare function IF_SETGRAPHICSHADOW(int0: type_501, int1: component): any; // 1129 -> 2117
declare function IF_SETSCROLLSIZE(int0: int, int1: int, int2: component): any; // 2289 -> 2120
declare function IF_SETMODELZOOM(int0: int, int1: component): any; // 1424 -> 2123
declare function IF_SETPARAM_INT(int0: type_501, int1: int, int2: component): any; // 53 -> 2127
declare function IF_SETOBJECT(int0: obj, int1: int, int2: component): any; // 1158 -> 2200
declare function IF_SETNPCHEAD(int0: npc, int1: component): any; // 1926 -> 2201
declare function IF_SETOBJECT_NONUM(int0: obj, int1: int, int2: component): any; // 1171 -> 2205
declare function IF_SETOP(int0: int, string0: string, int1: number): any; // 335 -> 2300
declare function IF_SETOPBASE(string0: string, int0: number): any; // 740 -> 2305
declare function IF_CLEAROPS(int0: component): any; // 2260 -> 2307
declare function IF_SETOPCURSOR(int0: type_501, int1: type_501, int2: component): any; // 1860 -> 2309
declare function IF_SETONCLICK(int0: type_501, unknown: any, int1: number): any; // 2200 -> 2400
declare function IF_SETONMOUSELEAVE(int0: type_501, unknown: any, int1: number): any; // 1916 -> 2404
declare function IF_SETONTARGETLEAVE(int0: type_501, unknown: any, int1: number): any; // 888 -> 2406
declare function IF_SETONVARTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 1611 -> 2407
declare function IF_SETONTIMER(int0: type_501, unknown: any, int1: number): any; // 1845 -> 2408
declare function IF_SETONOP(int0: type_501, unknown: any, int1: number): any; // 273 -> 2409
declare function IF_SETONDRAGCOMPLETE(int0: type_501, unknown: any, int1: number): any; // 845 -> 2410
declare function IF_SETONMOUSEREPEAT(int0: type_501, unknown: any, int1: number): any; // 679 -> 2412
declare function IF_SETONINVTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 306 -> 2414
declare function IF_SETONSTATTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 66 -> 2415
declare function IF_SETONTARGETENTER(...args: any[]): any; // 598 -> 2416
declare function IF_SETONSCROLLWHEEL(int0: type_501, unknown: any, int1: number): any; // 2134 -> 2417
declare function IF_SETONMISCTRANSMIT(...args: any[]): any; // 1064 -> 2422
declare function IF_SETONSUBCHANGE(...args: any[]): any; // 1784 -> 2424
declare function IF_SETONCAMFINISHED(int0: type_501, unknown: any, int1: number): any; // 211 -> 2426
declare function IF_SETONVARCTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 1283 -> 2428
declare function IF_SETONVARCSTRTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 779 -> 2429
declare function IF_SETONCLANSETTINGSTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 1847 -> 2431
declare function IF_SETONVARCLANTRANSMIT(...args: any[]): any; // 1884 -> 2433
declare function IF_GETX(int0: component): int; // 432 -> 2500
declare function IF_GETY(int0: component): int; // 2275 -> 2501
declare function IF_GETWIDTH(int0: component): int; // 1146 -> 2502
declare function IF_GETHEIGHT(int0: component): int; // 1393 -> 2503
declare function IF_GETLAYER(int0: component): component; // 745 -> 2505
declare function IF_GETSCROLLX(int0: component): int; // 1250 -> 2600
declare function IF_GETSCROLLY(int0: component): int; // 1971 -> 2601
declare function IF_GETTEXT(int0: component): string; // 664 -> 2602
declare function IF_GETSCROLLWIDTH(int0: component): int; // 1685 -> 2603
declare function IF_GETSCROLLHEIGHT(int0: component): int; // 1556 -> 2604
declare function IF_GETMODELZOOM(int0: component): int; // 1245 -> 2605
declare function IF_GETMODELANGLE_X(int0: component): int; // 502 -> 2606
declare function IF_GETMODELANGLE_Z(int0: component): int; // 2138 -> 2607
declare function IF_GETMODELANGLE_Y(int0: component): int; // 176 -> 2608
declare function IF_GETTRANS(int0: component): int; // 103 -> 2609
declare function IF_GETMODELXOF(int0: number): number; // 2234 -> 2610
declare function IF_GETMODELYOF(int0: number): number; // 1801 -> 2611
declare function IF_GETGRAPHIC(int0: component): graphic; // 1404 -> 2612
declare function IF_GETNEXTSUBID(int0: component): int; // 458 -> 2703
declare function IF_GETTARGETMASK(int0: component): int; // 2116 -> 2800
declare function printmessage(string0: string): any; // 336 -> 3100
declare function RESUME_OBJDIALOG(int0: obj): any; // 916 -> 3110
declare function MES_TYPED(int0: type_501, int1: type_501, string0: string): any; // 86 -> 3114
declare function RESUME_HSLDIALOG(int0: int): any; // 1213 -> 3116
declare function SOUND_SYNTH(int0: type_501, int1: type_501, int2: int): any; // 887 -> 3200
declare function SOUND_VORBIS_VOLUME(int0: vorbis, int1: type_501, int2: int, int3: type_501): any; // 702 -> 3206
declare function SOUND_VORBIS_RATE(int0: vorbis, int1: type_501, int2: type_501, int3: type_501, int4: int): any; // 1167 -> 3209
declare function CLIENTCLOCK(): int; // 1340 -> 3300
declare function INV_GETOBJ(int0: inv, int1: int): obj; // 1028 -> 3301
declare function INV_GETNUM(int0: inv, int1: int): int; // 2051 -> 3302
declare function INV_TOTAL(int0: inv, int1: obj): int; // 1976 -> 3303
declare function INV_SIZE(int0: inv): int; // 852 -> 3304
declare function STAT_BASE(int0: stat): int; // 1287 -> 3306
declare function STAT_VISIBLE_XP(int0: stat): int; // 716 -> 3307
declare function COORD(): coordgrid; // 1155 -> 3308
declare function COORDX(int0: coordgrid): int; // 1109 -> 3309
declare function COORDY(int0: coordgrid): int; // 2318 -> 3310
declare function COORDZ(int0: coordgrid): int; // 1450 -> 3311
declare function INVOTHER_GETOBJ(int0: inv, int1: int): obj; // 573 -> 3313
declare function RUNENERGY_VISIBLE(): int; // 2203 -> 3321
declare function MAP_LANG(): int; // 1567 -> 3335
declare function MOVECOORD(int0: coordgrid, int1: int, int2: int, int3: int): coordgrid; // 203 -> 3336
declare function GET_MOUSEX(): int; // 1633 -> 3342
declare function GET_MOUSEY(): int; // 744 -> 3343
declare function enum_getvalue(...args: any[]): any; // 384 -> 3408
declare function ENUM_GETOUTPUTCOUNT(int0: cs2enum): int; // 100 -> 3411
declare function CLAN_GETCHATCOUNT(): int; // 640 -> 3612
declare function CLAN_GETCHATMINKICK(int0: int): [type_501, type_501]; // 2296 -> 3616
declare function CLAN_GETCHATRANK(): int; // 1278 -> 3618
declare function CLAN_LEAVECHAT(...args: any[]): any; // 1504 -> 3620
declare function ACTIVECLANCHANNEL_GETRANKKICK(): int; // 2044 -> 3753
declare function ACTIVECLANCHANNEL_GETUSERRANK(int0: int): int; // 987 -> 3757
declare function ACTIVECLANCHANNEL_GETUSERSLOT(string0: string): int; // 133 -> 3760
declare function ADD(int0: int, int1: int): int; // 538 -> 4000
declare function SUB(int0: int, int1: int): int; // 1407 -> 4001
declare function MULTIPLY(int0: int, int1: int): int; // 1469 -> 4002
declare function DIVIDE(int0: int, int1: int): int; // 1484 -> 4003
declare function RANDOM(int0: int): int; // 1905 -> 4004
declare function RANDOMINC(int0: int): int; // 1225 -> 4005
declare function TESTBIT(int0: int, int1: int): int; // 1357 -> 4010
declare function MODULO(int0: int, int1: int): int; // 409 -> 4011
declare function POW(int0: int, int1: int): int; // 1617 -> 4012
declare function AND(int0: int, int1: int): int; // 903 -> 4014
declare function MIN(int0: int, int1: int): int; // 31 -> 4016
declare function MAX(int0: int, int1: int): int; // 2105 -> 4017
declare function SCALE(int0: int, int1: int, int2: int): int; // 333 -> 4018
declare function RANDOM_SOUND_PITCH(int0: vorbis, int1: type_501, int2: type_501, int3: int, int4: type_501, int5: type_501): [vorbis, type_501, type_501, type_501, int]; // 1417 -> 4019
declare function HSVTORGB(int0: int): int; // 1928 -> 4020
declare function strconcat(string0: string, string1: string): string; // 2034 -> 4101
declare function LOWERCASE(string0: string): string; // 1972 -> 4103
declare function strcmp(string0: string, string1: string): int; // 1377 -> 4107
declare function PARAHEIGHT(string0: string, int0: fontmetrics, int1: number): int; // 1695 -> 4108
declare function STRING_LENGTH(string0: string): int; // 1578 -> 4117
declare function SUBSTRING(string0: string, int0: int, int1: number): string; // 2117 -> 4118
declare function REMOVETAGS(string0: string): string; // 545 -> 4119
declare function STRING_INDEXOF_STRING(string0: string, string1: string, int0: number): int; // 1678 -> 4121
declare function TOSTRING_LOCALISED(int0: int, int1: type_501): string; // 1808 -> 4124
declare function STRINGWIDTH(string0: string, int0: number): int; // 2038 -> 4125
declare function OC_NAME(int0: obj): string; // 325 -> 4200
declare function item_getparam(...args: any[]): any; // 1527 -> 4208
declare function struct_getparam(...args: any[]): any; // 1251 -> 4500
declare function BAS_GETANIM_READY(int0: bas): seq; // 378 -> 4600
declare function CHAT_GETFILTER_PUBLIC(...args: any[]): any; // 1182 -> 5000
declare function CHAT_SETFILTER(...args: any[]): any; // 1035 -> 5001
declare function CHAT_GETFILTER_PRIVATE(): int; // 20 -> 5005
declare function CHAT_GETFILTER_TRADE(int0: number, int1: number): any; // 1831 -> 5016
declare function CHAT_PLAYERNAME_UNFILTERED(): string; // 1954 -> 5020
declare function WORLDMAP_GETMAPNAME(int0: maparea): string; // 1600 -> 5207
declare function WORLDMAP_JUMPTOSOURCECOORD(int0: coordgrid): any; // 65 -> 5214
declare function GETWINDOWMODE(): int; // 1148 -> 5306
declare function SPLINE_NEW(int0: type_501, int1: int): any; // 150 -> 5405
declare function SPLINE_ADDPOINT(int0: type_501, int1: int, int2: coordgrid, int3: int, int4: coordgrid, int5: int, int6: type_501): any; // 671 -> 5406
declare function SPLINE_LENGTH(int0: type_501): int; // 522 -> 5407
declare function CAM_MOVETO(int0: number, int1: number, int2: number, int3: number): any; // 568 -> 5500
declare function CAM_LOOKAT(int0: number, int1: number, int2: number, int3: number): any; // 2137 -> 5501
declare function CAM_MOVEALONG(int0: type_501, int1: int, int2: int, int3: int, int4: type_501, int5: int): any; // 199 -> 5502
declare function CAM_RESET(...args: any[]): any; // 1730 -> 5503
declare function CAM_FORCEANGLE(int0: int, int1: int): any; // 618 -> 5504
declare function CAM_FOLLOWCOORD(int0: coordgrid): any; // 956 -> 5511
declare function CAM_SMOOTHRESET(...args: any[]): any; // 2272 -> 5512
declare function LOBBY_LEAVELOBBY(...args: any[]): any; // 285 -> 5616
declare function USERFLOWFLAGS(): [int, int]; // 571 -> 5624
declare function LOGIN_CANCEL(...args: any[]): any; // 1694 -> 5630
declare function DATE_MINUTES(): int; // 422 -> 6300
declare function DATE_MINUTES_FROMRUNEDAY(int0: int): int; // 1107 -> 6306
declare function WORLDLIST_PINGWORLDS(int0: type_501): any; // 1844 -> 6509
declare function PUSH_CONSTANT_STRING(...args: any[]): any; // 663 -> 9001
declare function CAM2_REMOVEALLEFFECTS(...args: any[]): any; // 964 -> 10000
declare function NOTIFICATIONS_OPENSETTINGS(...args: any[]): any; // 597 -> 10001
declare function AUTOSETUP_SETMIN(...args: any[]): any; // 126 -> 10002
declare function CANCEL_INTERFACE_DRAG(...args: any[]): any; // 1299 -> 10003
declare function POP_INT_DISCARD(int0: type_501): any; // 1326 -> 10004
declare function STEAM_STORESTATS(): type_501; // 1511 -> 10005
declare function RESUME_COUNTDIALOG(string0: string): any; // 1041 -> 10006
declare function FRIEND_DEL(string0: string): any; // 1272 -> 10007
declare function INTERFACE_SETPICKINGRADIUS(int0: type_501): any; // 946 -> 10008
declare function OBJSTACK_TYPE(int0: type_501): any; // 284 -> 10009
declare function IF_SENDTOFRONT(int0: component): any; // 547 -> 10010
declare function IF_SENDTOBACK(int0: component): any; // 860 -> 10011
declare function MAP_PRELOAD(int0: coordgrid): any; // 1368 -> 10012
declare function IF_SETONVARTRANSMIT(int0: boolean): any; // 2281 -> 10013
declare function MINIMENU_CLOSE(...args: any[]): any; // 1963 -> 10014
declare function CAM2_REMOVEEFFECT(int0: type_501): any; // 2175 -> 10015
declare function DEEPLINK_CLEAR_INDEX(int0: type_501): any; // 1561 -> 10016
declare function CC_SETONDRAG(int0: type_501): any; // 507 -> 10017
declare function CC_PAGEDCAROUSEL_SETDYNAMICPAGECOUNT(int0: type_501): any; // 342 -> 10018
declare function CC_RADIALPROGRESSOVERLAY_SETVALUE(int0: type_501): any; // 902 -> 10019
declare function IF_CLOSESUBCLIENT(int0: component): any; // 1981 -> 10020
declare function CUTSCENE2D_STOP(int0: type_501): any; // 128 -> 10021
declare function PUSH_VARBIT(): int; // 1373 -> 10022
declare function POP_VARBIT(int0: int): any; // 1401 -> 10023
declare function PUSH_LONG_LOCAL(): BigInt; // 612 -> 10024
declare function CC_SETPAUSETEXT(string0: string): any; // 240 -> 10025
declare function CC_CLEAROPS(...args: any[]): any; // 303 -> 10026
declare function CAM2_ADDEFFECT_ZTILT(int0: type_501): type_501; // 1777 -> 10027
declare function MAP_MEMBERS(): type_501; // 1793 -> 10028
declare function CHAT_PLAYERNAME(): string; // 1824 -> 10029
declare function CAM2_SETCOLLISIONMODE(int0: type_501, int1: type_501): any; // 259 -> 10030
declare function ABORT_DIALOG(...args: any[]): any; // 2054 -> 10031
declare function CLIENTOPTION_SET(int0: int, int1: int): any; // 2160 -> 10032
declare function INT_TO_LONG(int0: int): BigInt; // 1234 -> 10033
declare function IF_SETMODELORTHOG(int0: type_501, int1: type_501): any; // 800 -> 10034
declare function CAM2_UPDATEEFFECT_ZTILT(int0: type_501, int1: int): any; // 2047 -> 10035
declare function CAM2_SETFIELDOFVIEW(int0: int, int1: int): any; // 1727 -> 10036
declare function IF_SETOBJECT_HIGHRES(int0: obj, int1: type_501): any; // 1758 -> 10037
declare function IF_RADIALPROGRESSOVERLAY_SETVALUE(int0: type_501, int1: type_501): any; // 2101 -> 10038
declare function CC_SETSUBTRACTINSETS(...args: any[]): any; // 2065 -> 10039
declare function OPENURLRAW(string0: string, int0: number): any; // 905 -> 10040
declare function IF_SETMOUSEOVERCURSOR(int0: type_501, int1: component): any; // 138 -> 10041
declare function VIEWPORT_SETFOV(int0: type_501, int1: type_501): any; // 1202 -> 10042
declare function CC_SETOPCURSOR(int0: int, int1: type_501): any; // 1964 -> 10043
declare function SHOP_OPENCATEGORIES(int0: type_501, int1: type_501): any; // 813 -> 10044
declare function CC_CHECK_SETBUTTONSIZE(...args: any[]): any; // 532 -> 10045
declare function CC_CHECK_SETALIGNMENT(int0: number): any; // 780 -> 10046
declare function enum_getstring(int0: type_501, int1: type_501): string; // 954 -> 10047
declare function IF_HASSUB(int0: component): type_501; // 794 -> 10048
declare function cc_getparam(...args: any[]): any; // 1646 -> 10049
declare function BITCOUNT(int0: int): int; // 514 -> 10050
declare function IF_SETONCAMERAUPDATETRANSMIT(...args: any[]): any; // 1379 -> 10051
declare function IF_SETONDIALOGABORT(int0: type_501, unknown: any, int1: number): any; // 40 -> 10052
declare function SETDEFAULTCURSORS(...args: any[]): any; // 1499 -> 10053
declare function OPENURL(string0: string, string1: string, int0: number): any; // 2257 -> 10054
declare function CC_RADIALPROGRESSOVERLAY_SET(int0: type_501, int1: type_501, int2: type_501): any; // 1955 -> 10055
declare function CC_RADIOGROUP_CLEAROPTIONS(...args: any[]): any; // 2090 -> 10056
declare function IF_TRIGGEROP(int0: component, int1: int, int2: int): any; // 1535 -> 10057
declare function IF_CALLONRESIZE(int0: component): any; // 1249 -> 10059
declare function IF_SET2DANGLE(int0: int, int1: component): any; // 69 -> 10060
declare function GET_COL_TAG(int0: int): string; // 1188 -> 10061
declare function OC_MINIMENU_COLOUR(int0: obj): int; // 1734 -> 10062
declare function CHAT_LASTUID(): int; // 105 -> 10063
declare function inttostring(int0: int, int1: type_501): string; // 858 -> 10064
declare function DATE_RUNEDAY_FROMDATE(int0: int, int1: int, int2: int): int; // 2227 -> 10065
declare function CC_SETHELD(...args: any[]): any; // 2159 -> 10066
declare function LOBBY_ENTERLOBBYREPLY(): type_501; // 602 -> 10067
declare function IF_HASSUBMODAL(int0: component, int1: type_501): type_501; // 2168 -> 10068
declare function IF_HASSUBOVERLAY(int0: component, int1: overlayinterface): type_501; // 1184 -> 10069
declare function OC_COST(int0: obj): BigInt; // 2232 -> 10070
declare function CC_CAROUSEL_SETSELECTED(...args: any[]): any; // 192 -> 10071
declare function CC_CAROUSEL_SETTEXTENTRIES(int0: number): any; // 440 -> 10072
declare function CC_CAROUSEL_SETICONENTRIES(int0: number): any; // 2341 -> 10073
declare function CC_RADIALPROGRESSOVERLAY_START(int0: type_501, int1: int): any; // 1260 -> 10074
declare function OR(int0: int, int1: int): int; // 772 -> 10075
declare function npc_getparam(...args: any[]): any; // 1587 -> 10076
declare function IF_GETHIDE(int0: component): boolean; // 1191 -> 10077
declare function DB_GETFIELDCOUNT(int0: dbrow, int1: type_501): int; // 1391 -> 10078
declare function IF_RADIALPROGRESSOVERLAY_SET(int0: type_501, int1: type_501, int2: type_501, int3: type_501): any; // 1743 -> 10079
declare function ACTIVECLANSETTINGS_FIND_LISTENED(): type_501; // 272 -> 10080
declare function PLAYER_GROUP_FIND(): type_501; // 1051 -> 10082
declare function IF_SETNPCMODEL(int0: npc, int1: component): any; // 241 -> 10083
declare function OPENURL_SHIM(string0: string, string1: string, string2: string, int0: number): any; // 1929 -> 10084
declare function CC_CHECK_SET(int0: boolean): any; // 1254 -> 10085
declare function CC_SETFEEDBACKMODE(int0: type_501): any; // 967 -> 10086
declare function CC_SETENABLED(int0: boolean): any; // 1274 -> 10087
declare function STAT_VISIBLE_XP_ACTUAL(int0: stat): int; // 122 -> 10088
declare function IGNORE_DEL(string0: string): any; // 1959 -> 10089
declare function CC_INPUT_SETUP(int0: type_501, int1: type_501, int2: type_501): any; // 586 -> 10090
declare function SHOP_APPLYPENDINGTRANSACTIONS(...args: any[]): any; // 248 -> 10091
declare function IF_GETTOP(): type_501; // 2043 -> 10092
declare function STAT(int0: stat): int; // 47 -> 10093
declare function dbrow_getfield(...args: any[]): any; // 2108 -> 10094
declare function IF_LIST_ADDENTRY(int0: type_501, string0: string, int1: number): type_501; // 2337 -> 10095
declare function IF_RADIALPROGRESSOVERLAY_START(int0: type_501, int1: int, int2: type_501): any; // 2251 -> 10096
declare function IF_SETONRESIZE(int0: type_501, unknown: any, int1: number): any; // 1709 -> 10097
declare function cc_setparam(int0: type_501, int1: type_501): any; // 363 -> 10098
declare function db_find_with_count(int0: type_501, int1: type_501, int2: type_501): int; // 1901 -> 10100
declare function IF_SETONMOUSEOVER(int0: type_501, unknown: any, int1: number): any; // 1883 -> 10101
declare function IF_FIND(int0: component): type_501; // 30 -> 10102
declare function FEDERATED_LOGIN(int0: type_501, int1: type_501): any; // 495 -> 10103
declare function IF_GETMODELYOF(int0: type_501): any; // 2127 -> 10104
declare function CC_SETNOCLICKTHROUGH(int0: boolean): any; // 1838 -> 10105
declare function ACTIVECLANCHANNEL_FIND_AFFINED(int0: type_501): any; // 554 -> 10106
declare function CC_SETONMOUSEREPEAT(int0: type_501, unknown: any): any; // 540 -> 10107
declare function DATE_RUNEDAY(): int; // 1403 -> 10108
declare function GETDEFAULTWINDOWMODE(int0: int, int1: int, int2: int, int3: int): type_501; // 600 -> 10109
declare function MAP_LOADINGSCREEN_SETTRIGGERPERCENT(int0: type_501, int1: type_501): any; // 1043 -> 10110
declare function IF_SETPAUSETEXT(string0: string, int0: number): any; // 499 -> 10111
declare function dbrow_findnext(...args: any[]): any; // 2259 -> 10112
declare function DB_FIND(int0: number): any; // 6 -> 10113
declare function IF_SETPARAM_STRING(int0: type_501, string0: string, int1: number): any; // 896 -> 10114
declare function CC_DELETE(...args: any[]): any; // 1921 -> 10115
declare function CC_FIND(int0: component, int1: int): type_501; // 2084 -> 10116
declare function CC_RESUME_PAUSEBUTTON(...args: any[]): any; // 1622 -> 10117
declare function CC_SETOUTLINE(int0: type_501): any; // 2082 -> 10118
declare function RESUME_STRINGDIALOG(string0: string): any; // 1432 -> 10119
declare function CLIENTTYPE(): type_501; // 2220 -> 10120
declare function IF_GETPARENTLAYER(int0: component): component; // 822 -> 10121
declare function SETDEFAULTCURSORS(int0: type_501, int1: type_501): any; // 656 -> 10122
declare function CAM2_GETCONTROLMODE(): type_501; // 633 -> 10123
declare function URLENCODE(string0: string): string; // 238 -> 10124
declare function CHAT_SENDPUBLIC(string0: string): any; // 89 -> 10125
declare function CHAT_SETMODE(int0: int): any; // 1726 -> 10126
declare function CLANFORUMQFC_TOSTRING(string0: string, long0: BigInt): [string, string]; // 1598 -> 10127
declare function CC_BUTTON_SETTOGGLED(int0: boolean): any; // 1309 -> 10128
declare function CC_BUTTON_SETCANTOGGLE(int0: type_501): any; // 1790 -> 10129
declare function PLAYERCOUNTRY(): type_501; // 2066 -> 10130
declare function WORLDMAP_GETCONFIGORIGIN(int0: maparea): coordgrid; // 1909 -> 10131
declare function CC_PAGEDLAYER_SETPAGELABELS(int0: type_501): any; // 1068 -> 10132
declare function CC_PAGEDLAYER_SETDYNAMICPAGECOUNT(int0: type_501): any; // 820 -> 10133
declare function CC_PAGEDLAYER_SETPAGEICONS(int0: type_501): any; // 327 -> 10134
declare function IF_CRMVIEW_INIT(): boolean; // 787 -> 10135
declare function CLANPROFILE_FIND(): type_501; // 1047 -> 10136
declare function CC_SCROLLBAR_SETUP(int0: type_501, int1: type_501, int2: type_501): any; // 173 -> 10137
declare function CC_SCROLLBAR_SETVISIBLE(int0: type_501): any; // 450 -> 10138
declare function CLIENTOPTION_GET(int0: int): int; // 986 -> 10139
declare function KEYHELD_ALT(): boolean; // 130 -> 10140
declare function IF_OPENSUBCLIENT(int0: component, int1: type_501): any; // 1081 -> 10141
declare function HIGHLIGHT_SET_CATEGORY_COLOUR(...args: any[]): any; // 1555 -> 10142
declare function HIGHLIGHT_SET_CATEGORY_MODE(int0: number, int1: number): any; // 2204 -> 10143
declare function OS_PHYSICALMEMORYSIZE(int0: type_501, int1: type_501, string0: string): [type_501, type_501, string, number]; // 1010 -> 10144
declare function CC_SETONVARTRANSMIT(int0: type_501, unknown: any): any; // 1206 -> 10145
declare function PLAYERMEMBER(): boolean; // 2307 -> 10146
declare function INV_TOTALCAT(int0: inv, int1: type_501): int; // 2124 -> 10147
declare function WORLDMAP_ISLOADED(): type_501; // 1951 -> 10149
declare function CC_FINDBYCATEGORY(int0: component, int1: int, int2: int): type_501; // 727 -> 10150
declare function IF_CLOSE(...args: any[]): any; // 518 -> 10151
declare function IF_SETENABLED(int0: boolean, int1: component): any; // 2147 -> 10152
declare function LONG_BRANCH_EQUALS(...args: any[]): any; // 825 -> 10153
declare function enum_getreverseindex(int0: type_501, int1: type_501, int2: cs2enum, int3: type_501, int4: int): type_501; // 2024 -> 10154
declare function INV_GETVAR(int0: inv, int1: int, int2: type_501): int; // 2050 -> 10155
declare function DETAIL_LOGINVOL(...args: any[]): any; // 185 -> 10156
declare function DETAIL_SPEECHVOL(...args: any[]): any; // 1772 -> 10157
declare function DETAIL_BGSOUNDVOL(...args: any[]): any; // 298 -> 10158
declare function DETAIL_MUSICVOL(...args: any[]): any; // 948 -> 10159
declare function DETAIL_SOUNDVOL(int0: number): any; // 359 -> 10160
declare function CC_DRAGPICKUP(int0: int, int1: int): any; // 2189 -> 10161
declare function CC_GETHEIGHT(): int; // 791 -> 10162
declare function WORLDLIST_FETCH(): type_501; // 928 -> 10163
declare function TOGGLEBIT(): type_501; // 1059 -> 10164
declare function CAM2_SETPOSITIONANGULARINTERPOLATION(int0: type_501): any; // 742 -> 10165
declare function CAM2_SETLINEARMOVEMENTMODE(int0: type_501): any; // 734 -> 10166
declare function IF_GET2DANGLE(int0: component): int; // 572 -> 10167
declare function CREATE_SUGGEST_NAME_REQUEST(...args: any[]): any; // 1707 -> 10168
declare function GET_OBJ_BOUNDING_BOX(): [type_501, int, int, int, int]; // 231 -> 10169
declare function GET_OBJ_SCREEN_POSITION(int0: int): [int, int, int]; // 145 -> 10170
declare function GET_OBJ_OVERLAY_HEIGHT(): int; // 756 -> 10171
declare function GET_ENTITY_BOUNDING_BOX(): [type_501, int, int, int, int]; // 115 -> 10172
declare function GET_ENTITY_SCREEN_POSITION(int0: int): [int, int, int]; // 2125 -> 10173
declare function GET_ENTITY_OVERLAY_HEIGHT(): int; // 1958 -> 10174
declare function GET_LOC_BOUNDING_BOX(): [type_501, int, int, int, int]; // 696 -> 10175
declare function GET_LOC_SCREEN_POSITION(int0: int): [int, int, int]; // 1294 -> 10176
declare function GET_LOC_OVERLAY_HEIGHT(): int; // 735 -> 10177
declare function OC_ALLOWSPLACEHOLDER(int0: obj): type_501; // 233 -> 10178
declare function STAFFMODLEVEL(): type_501; // 1529 -> 10180
declare function NOTIFICATIONS_INIT(...args: any[]): any; // 882 -> 10181
declare function CC_PAGEDCAROUSEL_SETSELECTED(int0: type_501, int1: type_501): any; // 1098 -> 10182
declare function CC_PAGEDLAYER_SETACTIVEPAGE(int0: type_501, int1: type_501): any; // 144 -> 10183
declare function SOUND_GROUP_STOP(int0: type_501): any; // 1662 -> 10184
declare function IF_BUTTON_SETTOGGLED(int0: type_501, int1: component): any; // 748 -> 10185
declare function LOBBY_ENTERGAMEREPLY(): int; // 79 -> 10186
declare function IF_SETRETEX(int0: int, int1: material, int2: material, int3: component): any; // 2236 -> 10187
declare function ACTIVECLANCHANNEL_FIND_LISTENED(): type_501; // 1898 -> 10188
declare function IF_SET2DANGLE(): type_501; // 694 -> 10189
declare function LOGIN_REPLY(): int; // 1980 -> 10190
declare function CC_CREATECHILD(int0: type_501, int1: int, int2: int): any; // 93 -> 10191
declare function mec_getparam(...args: any[]): any; // 1434 -> 10192
declare function IF_SETOPKEYIGNOREHELD(int0: type_501, int1: component): any; // 591 -> 10193
declare function IF_SETOPKEY(int0: int, int1: type_501, int2: type_501, int3: component): any; // 912 -> 10194
declare function ACHIEVEMENT_FINDGRACED(): int; // 1347 -> 10195
declare function IF_SETASPECT(int0: type_501, int1: type_501, int2: component): any; // 1817 -> 10196
declare function IF_SETONBUTTONCLICK(int0: number, unknown: any, int1: number): any; // 574 -> 10197
declare function CAM2_SETDEPTHPLANES(int0: type_501, int1: type_501): any; // 207 -> 10198
declare function INV_FREESPACE(int0: inv): int; // 413 -> 10199
declare function CC_SETPARAM_INT(int0: type_501, int1: int): any; // 1834 -> 10200
declare function CC_GETTEXT(): string; // 2305 -> 10201
declare function CC_GETWIDTH(): int; // 2192 -> 10202
declare function CC_SETNPCHEAD(int0: npc): any; // 699 -> 10205
declare function TARGETMODE_CANCEL(...args: any[]): any; // 217 -> 10206
declare function TARGETMODE_ACTIVE(): type_501; // 347 -> 10207
declare function WORLDLIST_SPECIFIC_THISWORLD(): int; // 1258 -> 10208
declare function PLATFORMTYPE(): type_501; // 1023 -> 10209
declare function MAP_WORLD(): int; // 1616 -> 10210
declare function HAS_NXT(): type_501; // 68 -> 10211
declare function FRIEND_GETWORLD(int0: int): int; // 1580 -> 10212
declare function CLAN_GETCHATUSERWORLD(int0: int): int; // 1173 -> 10213
declare function IF_SETONTARGETENTER(int0: type_501, string0: string, int1: number): any; // 1876 -> 10214
declare function OS_DRIVER_VENDOR(): int; // 2219 -> 10215
declare function SHOP_PURCHASEITEM(string0: string): any; // 1513 -> 10216
declare function CC_CLEARSCRIPTHOOKS(...args: any[]): any; // 907 -> 10217
declare function INV_TOTALPARAM(int0: inv, int1: type_501): int; // 1545 -> 10218
declare function WORLDMAP_DISABLEELEMENTCATEGORY(int0: type_501, int1: type_501): any; // 1406 -> 10219
declare function IF_CHECK_SET(int0: boolean, int1: type_501): any; // 510 -> 10220
declare function VIEWPORT_CLAMPFOV(int0: type_501, int1: type_501, int2: type_501, int3: type_501): any; // 137 -> 10221
declare function VIEWPORT_SETZOOM(int0: int, int1: int): any; // 1573 -> 10222
declare function IF_SETONFRIENDTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 1456 -> 10223
declare function CC_RADIOGROUP_SETOPTIONS(int0: type_501): any; // 516 -> 10224
declare function CC_RADIOGROUP_SETSELECTIONLIMITS(int0: type_501, int1: type_501): any; // 155 -> 10225
declare function RUNWEIGHT_VISIBLE(): int; // 123 -> 10226
declare function STEAM_SETACHIVEMENT(string0: string, int0: type_501, int1: number): type_501; // 1715 -> 10227
declare function IF_SETONCLANCHANNELTRANSMIT(int0: number, unknown: any, int1: number): any; // 156 -> 10228
declare function IF_SETONCLANTRANSMIT(int0: number, unknown: any, int1: number): any; // 1501 -> 10229
declare function WORLDMAP_3DVIEW_ACTIVE(int0: type_501): any; // 1692 -> 10230
declare function CC_SETONMOUSEOVER(): type_501; // 2309 -> 10231
declare function SETBIT(int0: int, int1: int): int; // 1470 -> 10232
declare function CLEARBIT(int0: int, int1: int): int; // 1186 -> 10233
declare function IF_DELETEALLNESTED(int0: type_501, int1: type_501, int2: type_501): type_501; // 328 -> 10234
declare function GENDER(): int; // 430 -> 10235
declare function ACHIEVEMENT_FINDCATEGORY(int0: category): int; // 1474 -> 10236
declare function POP_LONG_LOCAL(long0: BigInt): any; // 1300 -> 10237
declare function ADD_LONG(long0: BigInt, long1: BigInt): BigInt; // 621 -> 10238
declare function BASEIDKIT(int0: type_501, int1: idkit): any; // 1533 -> 10239
declare function enum_getreversecount(int0: type_501, int1: cs2enum, int2: type_501): int; // 313 -> 10240
declare function QUEST_GETDIFFICULTY(int0: quest): int; // 62 -> 10241
declare function IF_SETMODELLIGHTING(int0: int, int1: int, int2: int, int3: int, int4: int, int5: int, int6: int, int7: int, int8: int, int9: material, int10: component): any; // 701 -> 10242
declare function OC_IOP(int0: obj, int1: type_501): string; // 1256 -> 10243
declare function enum_hasoutput(int0: type_501, int1: cs2enum, int2: type_501): type_501; // 141 -> 10244
declare function QUEST_GETNAME(int0: quest): string; // 361 -> 10245
declare function ACHIEVEMENT_FINDSUBCAT(int0: category, int1: category): int; // 1130 -> 10246
declare function IF_SET_GAMESCREEN_ENABLED(int0: type_501): any; // 1481 -> 10247
declare function CC_GETINVCOUNT(): int; // 1848 -> 10248
declare function OC_UNCERT(int0: obj): obj; // 1638 -> 10249
declare function SEQLENGTH(int0: seq): int; // 245 -> 10250
declare function PARAWIDTH(string0: string, int0: fontmetrics, int1: number): int; // 911 -> 10251
declare function CC_SETSCROLLPOS(int0: int, int1: int): any; // 370 -> 10252
declare function OC_WEARPOS(int0: obj): int; // 642 -> 10253
declare function NOTIFICATIONS_SENDLOCAL(string0: string, string1: string, int0: number, int1: number): type_501; // 171 -> 10254
declare function IF_SETONRELEASE(...args: any[]): any; // 1290 -> 10255
declare function RESUME_CLANFORUMQFCDIALOG(string0: string): any; // 2263 -> 10256
declare function WORLDMAP_LISTELEMENT_START(int0: type_501, int1: int, int2: type_501, int3: type_501): type_501; // 2081 -> 10257
declare function IF_SETMAXLINES(int0: type_501, int1: component): any; // 706 -> 10258
declare function IF_CREATENESTED(int0: type_501, int1: int, int2: int, int3: int, int4: int, int5: component): type_501; // 799 -> 10260
declare function IF_SETTEXTALIGN(int0: int, int1: int, int2: int, int3: component): any; // 54 -> 10261
declare function quest_getparam(...args: any[]): any; // 654 -> 10262
declare function TEXT_SWITCH(int0: boolean, string0: string, string1: string): string; // 1490 -> 10263
declare function CREATE_NAME_AVAILABLEREQUEST(string0: string): any; // 1088 -> 10264
declare function IF_SETONKEY(int0: type_501, unknown: any, int1: number): any; // 491 -> 10265
declare function LOGIN_RESETREPLY(...args: any[]): any; // 2277 -> 10266
declare function LOGIN_INPROGRESS(): number; // 508 -> 10267
declare function CC_SLIDER_SETUPENUM(int0: type_501): any; // 562 -> 10268
declare function CC_SLIDER_SETUP(int0: type_501, int1: type_501, int2: type_501, int3: type_501, int4: type_501): any; // 1696 -> 10269
declare function IGNORE_TEST(string0: string): type_501; // 2342 -> 10270
declare function ACHIEVEMENT_ACHIEVEMENT_REQ_COUNT(int0: achievement): int; // 1908 -> 10271
declare function ACHIEVEMENT_IS_CHECKLIST(int0: achievement): type_501; // 1649 -> 10272
declare function CAM2_GETPOSITIONENTITY_ANGLEOFFSETS(): [int, int]; // 1664 -> 10273
declare function CAM2_GETPOSITIONMODE(): type_501; // 1205 -> 10274
declare function DATE_RUNEDAY_TODATE(int0: int): [int, int, int]; // 641 -> 10275
declare function REBOOTTIMER(): int; // 97 -> 10276
declare function CC_SETMAXLINES(int0: int): any; // 703 -> 10277
declare function CC_MODELGROUP_GETCAMERAYAWPITCHROLL(int0: fontmetrics): [int, type_501, type_501, type_501, type_501]; // 1367 -> 10278
declare function WORLDMAP_DISABLETEXTSIZE(int0: type_501, int1: type_501): any; // 1882 -> 10279
declare function WORLDMAP_DISABLETYPE(int0: type_501, int1: type_501): any; // 835 -> 10280
declare function IGNORE_GETNAME_UNFILTERED(...args: any[]): any; // 2299 -> 10281
declare function SETWALKMARKER(int0: type_501, int1: type_501): any; // 715 -> 10282
declare function IF_RESUME_PAUSEBUTTON(int0: type_501): any; // 1453 -> 10283
declare function CAM2_SETPOSITIONENTITY_NPC(...args: any[]): any; // 278 -> 10284
declare function CAM2_SETLOOKATENTITY_NPC(int0: number, int1: number, int2: number, int3: number): any; // 1462 -> 10285
declare function CLAN_GETCHATDISPLAYNAME(): string; // 1390 -> 10286
declare function FRIEND_PLATFORM(int0: int): type_501; // 393 -> 10287
declare function CC_SETONCLICKREPEAT(int0: number, unknown: any): any; // 396 -> 10288
declare function CC_GETGRAPHIC(): graphic; // 2091 -> 10289
declare function IF_SETDRAGGABLE(int0: component, int1: type_501, int2: component): any; // 874 -> 10290
declare function CC_SETPARAM_STRING(int0: type_501, string0: string): any; // 1628 -> 10291
declare function IF_SETPLAYERMODEL_SELF(int0: type_501): any; // 1362 -> 10292
declare function FEDERATED_LOGIN_STATUS(): int; // 728 -> 10293
declare function SSO_AVAILABLE(): type_501; // 1142 -> 10294
declare function CAM2_ADDEFFECT_SHAKE(int0: type_501, int1: type_501, int2: type_501): type_501; // 95 -> 10295
declare function STAT_BASE_ACTUAL(int0: stat): int; // 0 -> 10296
declare function CC_GETCOLOUR(): int; // 407 -> 10297
declare function IF_CREATECHILD(int0: type_501, int1: int, int2: int, int3: component): any; // 817 -> 10298
declare function AUTOSETUP_DOSETUP(): type_501; // 474 -> 10299
declare function STOCKMARKET_ISOFFEREMPTY(int0: int, int1: type_501): type_501; // 1215 -> 10300
declare function CC_SETMOUSEOVERCURSOR(int0: type_501): any; // 1240 -> 10301
declare function PLAYER_GROUP_MEMBER_GET_STATUS(int0: int): type_501; // 1497 -> 10302
declare function IF_SETRECOL(int0: type_501, int1: type_501, int2: int, int3: component): any; // 153 -> 10303
declare function USERDETAIL_QUICKCHAT(): type_501; // 1532 -> 10305
declare function DETAILGET_LOGINVOL(): type_501; // 2037 -> 10306
declare function DETAILGET_SPEECHVOL(...args: any[]): any; // 415 -> 10307
declare function DETAILGET_BGSOUNDVOL(...args: any[]): any; // 634 -> 10308
declare function DETAILGET_MUSICVOL(...args: any[]): any; // 1992 -> 10309
declare function DETAILGET_SOUNDVOL(...args: any[]): any; // 161 -> 10310
declare function LOBBY_ENTERGAME(string0: string, int0: number): any; // 1870 -> 10311
declare function ACTIVECLANSETTINGS_GETAFFINEDCOUNT(): int; // 1949 -> 10312
declare function CC_GETINVOBJECT(): obj; // 1944 -> 10313
declare function OC_MEMBERS(int0: obj): int; // 460 -> 10314
declare function CC_SETOBJECT_HIGHRES(int0: obj): any; // 1832 -> 10315
declare function SHOP_REQUESTDATA(...args: any[]): any; // 179 -> 10316
declare function IF_GETFONTMETRICS(int0: component): fontmetrics; // 517 -> 10317
declare function CC_RADIOGROUP_SETOPTIONSELECTED(int0: int, int1: type_501, int2: type_501): type_501; // 1313 -> 10318
declare function AUTOSETUP_GETLEVEL(): type_501; // 1515 -> 10319
declare function CC_GETHIDE(): boolean; // 809 -> 10320
declare function LONG_BRANCH_GREATER_THAN(...args: any[]): any; // 1132 -> 10321
declare function SUB_LONG(long0: BigInt, long1: BigInt): BigInt; // 1091 -> 10322
declare function IF_GETNEXTCATEGORYSUBID(int0: int, int1: component): int; // 1007 -> 10323
declare function WORLDMAP_GETDISPLAYCOORD(int0: var_reference): int; // 720 -> 10324
declare function RESEND_UID_PASSPORT_REQUEST(...args: any[]): any; // 1275 -> 10325
declare function CC_GETMODELZOOM(): int; // 990 -> 10326
declare function CC_GETMODELANGLE_Z(): number; // 447 -> 10327
declare function CC_GETMODELANGLE_Y(): int; // 843 -> 10328
declare function CC_GETMODELANGLE_X(...args: any[]): any; // 1447 -> 10329
declare function CC_GETMODELYOF(): int; // 1228 -> 10330
declare function CC_GETMODELXOF(): number; // 1771 -> 10331
declare function MINIMENUOPEN(int0: component, int1: type_501): type_501; // 1050 -> 10332
declare function IF_SETDRAGDEADTIME(...args: any[]): any; // 1787 -> 10333
declare function IF_SETDRAGDEADZONE(int0: number, int1: number): any; // 1706 -> 10334
declare function ACTIVECLANCHANNEL_GETUSERWORLD(int0: int): int; // 2070 -> 10335
declare function CC_GETDYNAMICLAYER(): type_501; // 1097 -> 10336
declare function CC_DELETEALLNESTED(...args: any[]): any; // 615 -> 10337
declare function CC_GETOPBASE(): string; // 998 -> 10338
declare function MARKETING_INITATTRIBUTION(...args: any[]): any; // 304 -> 10339
declare function MARKETING_INITANALYTICS(...args: any[]): any; // 1524 -> 10340
declare function OC_HASVAROBJ(int0: obj): type_501; // 850 -> 10341
declare function CLAN_JOINCHAT(string0: string): any; // 1601 -> 10342
declare function SHOP_PURCHASEITEMSTATUS(): type_501; // 1464 -> 10343
declare function IF_SETONHORIZONTALSWIPE(int0: type_501, unknown: any, int1: number): any; // 863 -> 10344
declare function IF_LIST_SETDROPDOWNNUMENTRIES(int0: number, int1: number): any; // 1581 -> 10345
declare function STYLESHEET_GET_VALUE(int0: stylesheet, string0: string, int1: number): int; // 592 -> 10346
declare function IF_GETSTYLESHEET(int0: component): type_501; // 636 -> 10347
declare function IF_LIST_SETSELECTIONLIMIT(...args: any[]): any; // 34 -> 10348
declare function LONG_BRANCH_GREATER_THAN_OR_EQUALS(...args: any[]): any; // 1736 -> 10349
declare function INV_STOCKBASE(int0: type_501, int1: type_501): type_501; // 1160 -> 10350
declare function ACHIEVEMENT_SUBCAT(int0: achievement): category; // 2207 -> 10351
declare function ACHIEVEMENT_CATEGORY(int0: achievement): category; // 344 -> 10352
declare function CC_SETCHILDSPACING(...args: any[]): any; // 1396 -> 10353
declare function CC_PANEL_SETISVERTICAL(int0: number): any; // 1103 -> 10354
declare function FULLSCREEN_GETMODE(int0: int): [int, int]; // 729 -> 10355
declare function OC_CATEGORY(int0: obj): category; // 709 -> 10356
declare function CC_SETOPTKEYIGNOREHELD(...args: any[]): any; // 2113 -> 10357
declare function CC_SETOPTKEY(int0: int, int1: int): any; // 1243 -> 10358
declare function IF_SETONVERTICALSWIPE(int0: type_501, unknown: any, int1: number): any; // 1207 -> 10359
declare function POP_STRING_DISCARD(string0: string): any; // 1057 -> 10360
declare function IF_SETONPLAYERGROUPTRANSMIT(...args: any[]): any; // 724 -> 10361
declare function QUIT(...args: any[]): any; // 1530 -> 10362
declare function DB_GETROWTABLE(int0: dbrow): type_501; // 2177 -> 10363
declare function IF_SETPLAYERHEAD_SELF(int0: type_501, int1: type_501): type_501; // 1120 -> 10364
declare function VIDEO_ADVERT_FORCE_REMOVE(...args: any[]): any; // 143 -> 10365
declare function CC_SETOBJECT_ALWAYSNUM(int0: obj, int1: int): any; // 1361 -> 10366
declare function CC_SETOBJECT_NONUM(int0: obj, int1: int): any; // 712 -> 10367
declare function CC_SETOBJECT(int0: obj, int1: int): any; // 2118 -> 10368
declare function APPLET_HASFOCUS(): type_501; // 326 -> 10369
declare function CAM2_SETPOSITIONPOINTCOLLISION(int0: type_501): any; // 355 -> 10370
declare function MULTIPLY_LONG(long0: BigInt, long1: BigInt): BigInt; // 1281 -> 10371
declare function CC_LIST_CLEARSELECTION(...args: any[]): any; // 358 -> 10372
declare function IF_SETVFLIP(int0: type_501, int1: component): any; // 2292 -> 10373
declare function IF_GETMODEL(int0: type_501): model; // 1261 -> 10374
declare function LOBBY_ENTERLOBBY_SSO(string0: string, int0: number): any; // 1460 -> 10375
declare function IF_SETONHOOK46(...args: any[]): any; // 351 -> 10376
declare function CC_GETTRANS(): int; // 274 -> 10378
declare function CC_GRID_SETLAYOUTPARAMS(int0: number, int1: number, int2: number): any; // 2058 -> 10379
declare function IF_SETFEEDBACKMODE(...args: any[]): any; // 2007 -> 10380
declare function POP_INT_DISCARD(...args: any[]): any; // 607 -> 10381
declare function ACTIVECLANSETTINGS_GETAFFINEDMUTED(int0: number): any; // 395 -> 10382
declare function CC_SETOPTKEYRATE(int0: type_501, int1: type_501): any; // 1939 -> 10383
declare function CC_COMBO_CLEARENTRIES(...args: any[]): any; // 688 -> 10384
declare function IF_SETONDROPDOWNSELECT(int0: type_501, string0: string, int1: number): type_501; // 497 -> 10385
declare function WORLDMAP_CLOSEMAP(...args: any[]): any; // 73 -> 10386
declare function IF_CLEARSCRIPTHOOKS(int0: component): any; // 2231 -> 10387
declare function IF_SETONDRAG(int0: type_501, unknown: any, int1: number): any; // 1802 -> 10388
declare function MAX_LONG(long0: BigInt, long1: BigInt): BigInt; // 438 -> 10389
declare function FORMATMINIMENU(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number, int8: number, int9: number, int10: number, int11: number): any; // 60 -> 10390
declare function IF_LIST_SETENTRIES(int0: type_501, int1: component): any; // 2083 -> 10391
declare function CC_SETONDROPDOWNSELECT(int0: number, unknown: any): any; // 300 -> 10392
declare function SCALE_LONG(long0: BigInt, long1: BigInt, long2: BigInt): BigInt; // 1083 -> 10393
declare function COS_DEG(int0: number): [number, number, number]; // 1435 -> 10395
declare function SIN_DEG(int0: number, int1: number, int2: number): any; // 2224 -> 10396
declare function UI_GETDYNID(int0: int): int; // 1012 -> 10397
declare function UI_GETCATEGORY(int0: int): int; // 868 -> 10398
declare function COORDZ_FINE(): number; // 109 -> 10399
declare function COORDX_FINE(string0: string): any; // 1503 -> 10400
declare function MOVECOORD_FINE(string0: string, int0: number, int1: number, int2: number, int3: number): any; // 1230 -> 10401
declare function COORDY_FINE(string0: string, int0: number, int1: number, int2: number, string1: string): any; // 1219 -> 10402
declare function COORD_GRIDTOFINE(int0: coordgrid, int1: type_501): string; // 29 -> 10403
declare function IF_SETPLAYERHEAD_SELF(int0: type_501): type_501; // 1637 -> 10404
declare function DETAIL_WATERDETAIL_HIGH(int0: type_501, int1: type_501, int2: type_501): type_501; // 2303 -> 10405
declare function IF_SETTEXTANTIMACRO(int0: type_501, int1: component): any; // 966 -> 10406
declare function CC_GETTARGETMASK(): int; // 2202 -> 10407
declare function PLAYER_GROUP_GET_OWNER_SLOT(int0: int): [type_501, type_501]; // 2135 -> 10408
declare function CC_NPC_SETCUSTOMRETEX(int0: type_501, int1: type_501): any; // 36 -> 10409
declare function SETBIT_RANGE_TOINT(int0: int, int1: int, int2: type_501, int3: type_501): int; // 2133 -> 10410
declare function LONG_BRANCH_LESS_THAN(...args: any[]): any; // 804 -> 10411
declare function DIVIDE_LONG(long0: BigInt, long1: BigInt): BigInt; // 876 -> 10412
declare function IGNORE_ADD_TEMP(string0: string): any; // 189 -> 10413
declare function FRIEND_TEST(string0: string): type_501; // 1828 -> 10414
declare function COMLEVEL_ACTIVE(): int; // 1495 -> 10415
declare function VIEWPORT_GETBOUNDS(): [int, int, int, int]; // 1374 -> 10416
declare function TTV_LIVESTREAMS_UPDATE(): type_501; // 1211 -> 10417
declare function IF_ADDGRAPHIC(int0: type_501, int1: graphic, int2: type_501): any; // 1518 -> 10418
declare function FRIEND_ADD(string0: string): any; // 142 -> 10419
declare function SSO_LOGOUT(...args: any[]): any; // 1953 -> 10420
declare function DATE_YEAR(): int; // 557 -> 10421
declare function OC_CERT(int0: obj): obj; // 260 -> 10422
declare function IF_SETSUBTRACTINSETS(int0: number, int1: number): any; // 1604 -> 10423
declare function WORLDMAP_GETZOOM(): number; // 1632 -> 10424
declare function WORLDMAP_SETZOOM(int0: number): any; // 1756 -> 10425
declare function PLAYER_GROUP_MEMBER_GET_RANK(int0: int): type_501; // 425 -> 10426
declare function PLAYER_GROUP_MEMBER_IS_OWNER(int0: int): type_501; // 1713 -> 10427
declare function DEEPLINK_GET(int0: int): type_501; // 1208 -> 10428
declare function DEEPLINK_COUNT(): int; // 2140 -> 10429
declare function QUEST_FINISHED(int0: quest): boolean; // 2053 -> 10430
declare function IF_GETENABLED(int0: type_501): type_501; // 1095 -> 10431
declare function CC_TRIGGEROP(int0: type_501): any; // 181 -> 10432
declare function UNPACK_LONG(long0: BigInt): [type_501, int]; // 1782 -> 10433
declare function SSO_DISPLAYNAME(): string; // 926 -> 10434
declare function CC_GETPARENTLAYER(): component; // 476 -> 10435
declare function IGNORE_ADD(string0: string): any; // 1565 -> 10436
declare function CC_GETFONTMETRICS(): fontmetrics; // 2173 -> 10437
declare function CC_SETSCROLLSIZE(int0: int, int1: int): any; // 492 -> 10438
declare function CAM2_SETPOSITIONPOINT_POINT(string0: string): any; // 453 -> 10439
declare function CAM2_SETLOOKATPOINT_POINT(...args: any[]): any; // 435 -> 10440
declare function ESCAPE(string0: string): string; // 711 -> 10441
declare function CAM2_SETLOOKATENTITY_PLAYER(int0: int, int1: int, int2: int, int3: type_501): any; // 1514 -> 10442
declare function CAM2_SETPOSITIONMODE(int0: type_501): any; // 2030 -> 10443
declare function CAM2_SETLOOKATMODE(int0: type_501): any; // 1298 -> 10444
declare function CC_SETONBUTTONCLICK(int0: type_501, unknown: any): any; // 184 -> 10445
declare function WINDOW_GETINSETS(): [int, int, int, int]; // 1584 -> 10446
declare function NOTIFICATIONS_CANCELLOCAL(int0: int): any; // 2298 -> 10447
declare function ACTIVECLANSETTINGS_GETCLANNAME(): string; // 1826 -> 10448
declare function LONG_BRANCH_NOT(...args: any[]): any; // 2315 -> 10449
declare function CC_SETMODELLIGHTING(int0: int, int1: int, int2: int, int3: int, int4: int, int5: int, int6: int, int7: int, int8: int, int9: material): any; // 1887 -> 10450
declare function CC_SETSTYLESHEET(int0: number): any; // 690 -> 10451
declare function DB_LISTALL(int0: type_501): int; // 1686 -> 10452
declare function CAM_GETANGLE_YA(): int; // 2313 -> 10453
declare function CAM_GETANGLE_XA(): int; // 42 -> 10454
declare function PLAYERMODLEVEL(): type_501; // 1993 -> 10455
declare function PLAYERMOD(): type_501; // 579 -> 10456
declare function CC_SETASPECT(int0: int, int1: int): any; // 1919 -> 10457
declare function CC_GETGRAPHICDIMENSIONS(): [int, int]; // 1636 -> 10458
declare function CC_GETSCROLLWIDTH(): int; // 908 -> 10459
declare function CC_GETSCROLLX(): int; // 1096 -> 10460
declare function VIEWPORT_GETZOOM(): [int, int]; // 824 -> 10461
declare function IF_SETONPLAYERGROUPVARPTRANSMIT(...args: any[]): any; // 225 -> 10462
declare function IF_NPC_SETCUSTOMRETEX(int0: type_501, int1: material, int2: type_501): any; // 1433 -> 10463
declare function IF_NPC_SETCUSTOMHEADMODEL(int0: type_501, int1: type_501, int2: type_501): any; // 1742 -> 10464
declare function IF_SETONHORIZONTALPINCH(...args: any[]): any; // 1974 -> 10465
declare function IF_SETONVERTICALPINCH(...args: any[]): any; // 1093 -> 10466
declare function IF_SETPINCHFLAGS(...args: any[]): any; // 1114 -> 10467
declare function IF_SETPINCHDEADZONE(int0: number, int1: number): any; // 891 -> 10468
declare function CHATPHRASE_GETDYNAMICCOMMANDCOUNT(int0: chatphrase): int; // 1755 -> 10469
declare function IF_SETONSTOCKTRANSMIT(...args: any[]): any; // 340 -> 10470
declare function IGNORE_SETNOTES(string0: string, string1: string): any; // 1137 -> 10471
declare function IGNORE_GETNAME(int0: int): [string, string]; // 43 -> 10472
declare function FRIEND_SETNOTES(string0: string, string1: string): any; // 1502 -> 10473
declare function FRIEND_GETNAME(int0: int): [string, string]; // 367 -> 10474
declare function CC_GETOP(int0: type_501): string; // 1842 -> 10480
declare function FRIEND_SETRANK(...args: any[]): any; // 1809 -> 10481
declare function STRING_INDEXOF_CHAR(string0: string, int0: int, int1: number): int; // 1336 -> 10482
declare function STYLESHEET_GET_PARENT_ID(int0: stylesheet): stylesheet; // 1358 -> 10483
declare function STYLESHEET_HAS_VALUE(int0: stylesheet, string0: string): type_501; // 890 -> 10484
declare function WORLDLIST_SPECIFIC(int0: int): [int, string, int, string, number, number, string]; // 991 -> 10485
declare function IF_SETONCHATTRANSMIT(int0: type_501, unknown: any, int1: number): any; // 1508 -> 10486
declare function OC_WEARPOS2(int0: obj): type_501; // 22 -> 10487
declare function WORLDMAP_JUMPTODISPLAYCOORD(int0: coordgrid): any; // 1196 -> 10488
declare function HAS_HTML5(): type_501; // 781 -> 10489
declare function STOCKMARKET_ISOFFERFINISHED(int0: int, int1: type_501): type_501; // 2171 -> 10490
declare function LONG_BRANCH_LESS_THAN_OR_EQUALS(...args: any[]): any; // 276 -> 10491
declare function CC_CALLONRESIZE(...args: any[]): any; // 87 -> 10492
declare function FRIEND_GETSLOTFROMNAME(string0: string): int; // 1005 -> 10493
declare function GETBIT_RANGE(int0: int, int1: int, int2: int): int; // 1320 -> 10494
declare function CC_SETOPKEYIGNOREHELD(int0: int): any; // 1218 -> 10495
declare function CC_SETOPKEY(int0: int, int1: int, int2: int, int3: type_501, int4: type_501, int5: type_501, int6: type_501, int7: type_501, int8: type_501, int9: type_501, int10: type_501): any; // 2139 -> 10496
declare function AUTOSETUP_BEGIN(...args: any[]): any; // 2098 -> 10497
declare function IF_SETOBJECT_ALWAYSNUM(int0: obj, int1: int, int2: component): any; // 296 -> 10498
declare function CC_GET2DANGLE(): int; // 2003 -> 10499
declare function OC_STACKABLE(int0: obj): type_501; // 19 -> 10500
declare function ACHIEVEMENT_REQSTATE(int0: achievement): int; // 895 -> 10501
declare function CC_SENDTOFRONT(...args: any[]): any; // 1648 -> 10502
declare function TTV_LIBRARY_REQUEST(): int; // 1002 -> 10503
declare function CAM2_GETPOSITIONPOINT_POINT(...args: any[]): any; // 726 -> 10504
declare function INVPOW(int0: int, int1: type_501): int; // 1152 -> 10506
declare function GETCLIPBOARD(): string; // 974 -> 10507
declare function QUEST_STATREQ_LEVEL(): [number, number]; // 2018 -> 10508
declare function QUEST_STATREQ_STAT(int0: number, int1: number): any; // 2270 -> 10509
declare function QUEST_STATREQ_COUNT(int0: quest): int; // 1718 -> 10510
declare function CC_SETOPKEYRATE(int0: int, int1: type_501, int2: type_501): any; // 898 -> 10511
declare function IF_SETTEXTSHADOW(int0: type_501, int1: component): any; // 1429 -> 10512
declare function IF_LIST_SETISSELECTED(int0: int, int1: type_501, int2: type_501, int3: component): any; // 1873 -> 10513
declare function MARKETING_SENDATTRIBUTIONEVENT(string0: string): any; // 823 -> 10514
declare function MARKETING_SENDANALYTICSEVENT(string0: string): any; // 847 -> 10515
declare function QUEST_POINTSREQ(int0: quest): int; // 419 -> 10516
declare function CC_SETONVARCSTRTRANSMIT(int0: type_501, unknown: any): any; // 90 -> 10517
declare function CC_SETONINVTRANSMIT(int0: type_501, unknown: any): any; // 2274 -> 10518
declare function TOSTRING_LOCALISED_LONG(long0: BigInt, int0: number): string; // 1668 -> 10519
declare function ACHIEVEMENT_ALLPREREQMET(int0: achievement): type_501; // 2294 -> 10520
declare function QUEST_STARTED(int0: quest): type_501; // 2244 -> 10521
declare function NOTIFICATIONS_SENDGROUPEDLOCAL(int0: int, int1: int): [int, string, number]; // 1893 -> 10522
declare function IF_SETONGAMEPADBUTTONHELD(...args: any[]): any; // 1054 -> 10523
declare function IF_SETONGAMEPADTRIGGER(...args: any[]): any; // 390 -> 10524
declare function IF_SETONGAMEPADAXIS(...args: any[]): any; // 530 -> 10525
declare function IF_SETONGAMEPADBUTTON(...args: any[]): any; // 1987 -> 10526
declare function ABS(int0: int): int; // 204 -> 10527
declare function KEYHELD_SHIFT(): boolean; // 2286 -> 10528
declare function KEYHELD_CTRL(): boolean; // 2071 -> 10529
declare function CC_LIST_SETENTRYICON(int0: int, int1: graphic): any; // 1236 -> 10530
declare function CC_LIST_ADDENTRY(int0: int, string0: string, int1: number): type_501; // 1550 -> 10531
declare function ACHIEVEMENT_FINDNEXT(): achievement; // 1027 -> 10532
declare function CHATPHRASE_GETAUTORESPONSECOUNT(int0: chatphrase): int; // 283 -> 10533
declare function TTV_WEBCAM_GETDEVICE_BYUNIQUENAME(string0: string): [int, string, string]; // 1060 -> 10534
declare function MAP_LOADEDPERCENT(): int; // 1652 -> 10535
declare function CAM2_ISENABLED(): type_501; // 1710 -> 10536
declare function VIEWPORT_GETEFFECTIVESIZE(): [int, int]; // 1551 -> 10538
declare function SETHARDCODEDOPCURSORS(int0: type_501, int1: type_501): any; // 226 -> 10539
declare function QUEST_GETSORTNAME(int0: number): any; // 205 -> 10540
declare function CC_SENDTOBACK(...args: any[]): any; // 1978 -> 10541
declare function INVOTHER_TOTAL(int0: type_501, int1: type_501): int; // 1418 -> 10542
declare function IF_GET_GAMESCREEN(): component; // 465 -> 10543
declare function CC_SETNPCMODEL(int0: npc): any; // 1305 -> 10544
declare function CREATE_SUGGEST_NAME_REPLY(): [number, string]; // 1117 -> 10545
declare function ACTIVECLANSETTINGS_GETAFFINEDRANK(int0: type_501): int; // 827 -> 10546
declare function ACTIVECLANSETTINGS_GETAFFINEDSLOT(string0: string): type_501; // 299 -> 10547
declare function WORLDMAP_3DVIEW_SETLODDISTANCE(int0: type_501, int1: int): any; // 855 -> 10548
declare function PLAYER_GROUP_MEMBER_GET_DISPLAYNAME(int0: int): string; // 1559 -> 10549
declare function PLAYER_GROUP_MEMBER_COUNT(): int; // 127 -> 10550
declare function IF_SETTARGETVERB(string0: string, int0: number): any; // 1603 -> 10551
declare function IF_SETOPKEYRATE(int0: type_501, int1: type_501, int2: type_501, int3: type_501): any; // 1675 -> 10552
declare function DETAILGET_INTERFACESCALE(): number; // 292 -> 10553
declare function ACTIVECHATPHRASE_PREPARE(): [number, number]; // 770 -> 10554
declare function TTV_STREAM_GETVIEWERS(): int; // 1936 -> 10555
declare function TTV_STREAM_GETSTATE(): type_501; // 317 -> 10556
declare function IF_SETMODELTINT(int0: int, int1: type_501, int2: type_501, int3: int, int4: component): any; // 1932 -> 10557
declare function MAP_LOADINGSCREEN_ISOPEN(): type_501; // 1979 -> 10558
declare function SOUND_SPEECH_VOLUME(int0: vorbis, int1: type_501, int2: type_501, int3: type_501): any; // 988 -> 10559
declare function OC_ICURSOR(int0: number, int1: number): any; // 2025 -> 10560
declare function ACHIEVEMENT_GETNAME(int0: achievement): string; // 98 -> 10561
declare function OPENSTORE(int0: type_501, string0: string): any; // 2205 -> 10562
declare function CREATE_REPLY(): type_501; // 859 -> 10563
declare function TELEMETRY_GET_GRID_VALUE(int0: int, int1: int, int2: int): int; // 993 -> 10564
declare function TELEMETRY_GET_COLUMN_INDEX(int0: int, int1: int): int; // 323 -> 10565
declare function TELEMETRY_GET_ROW_INDEX(int0: int, int1: int): int; // 939 -> 10566
declare function TELEMETRY_GET_GROUP_INDEX(int0: int): int; // 442 -> 10567
declare function define_array(int0: int): any; // 353 -> 10569
declare function STOCKMARKET_GETOFFERITEM(int0: int, int1: type_501): obj; // 196 -> 10570
declare function CHAT_CLEAR(...args: any[]): any; // 1701 -> 10571
declare function CREATE_NAME_VALIDATE_REPLY(): type_501; // 626 -> 10572
declare function OC_DESC(int0: obj): string; // 1641 -> 10573
declare function PUSH_CONSTANT_INT(string0: string, int0: number): [string, type_501, number]; // 925 -> 10574
declare function IF_GETCOLOUR(int0: component): int; // 831 -> 10575
declare function FORMAT_DATETIME_FROM_MINUTES(int0: int): string; // 1785 -> 10576
declare function CAM2_SETPOSITIONENTITY_PLAYER(int0: int, int1: int, int2: int, int3: int, int4: int, int5: type_501, int6: type_501, int7: type_501): any; // 1863 -> 10577
declare function TTV_LOGIN(string0: string, string1: string): type_501; // 2074 -> 10578
declare function RESUME_COUNTDIALOG_LONG(string0: string): any; // 1140 -> 10579
declare function CC_RADIALPROGRESSOVERLAY_GETPROGRESS(): int; // 1354 -> 10580
declare function TTV_WEBCAM_STOP(int0: int): type_501; // 1301 -> 10581
declare function IF_GETINVCOUNT(int0: component): type_501; // 457 -> 10583
declare function IF_GETINVOBJECT(int0: component): obj; // 1262 -> 10584
declare function INVOTHER_GETVAR(int0: inv, int1: int, int2: type_501): int; // 1078 -> 10585
declare function FORCE_INTERFACE_DRAG(...args: any[]): any; // 1665 -> 10586
declare function CC_SETMODELZOOM(int0: int): any; // 1389 -> 10587
declare function WORLDMAP_GETCONFIGZOOM(int0: maparea): int; // 193 -> 10588
declare function WORLDMAP_SETMAP(int0: maparea): any; // 1990 -> 10589
declare function WORLDMAP_GETCURRENTMAP(): maparea; // 1521 -> 10590
declare function CC_SETONSCROLLWHEEL(int0: type_501, unknown: any): any; // 1900 -> 10591
declare function TTV_WEBCAM_START(int0: int, int1: int): type_501; // 45 -> 10592
declare function ACHIEVEMENT_TOTAL_RUNESCORE(): int; // 1989 -> 10593
declare function QUEST_QUESTREQ(int0: quest, int1: int): quest; // 1935 -> 10594
declare function QUEST_QUESTREQ_COUNT(int0: quest): int; // 1427 -> 10595
declare function CHAT_SENDABUSEREPORT(...args: any[]): any; // 546 -> 10596
declare function RESUME_NAMEDIALOG(string0: string): any; // 400 -> 10597
declare function USERDETAIL_LOBBY_PLAYAGE(): type_501; // 1968 -> 10598
declare function STOCKMARKET_GETOFFERPRICE(int0: int, int1: type_501): BigInt; // 1852 -> 10599
declare function STOCKMARKET_GETOFFERCOUNT(int0: int, int1: type_501): int; // 660 -> 10600
declare function NOTIFICATIONS_ISLOCALSCHEDULED(): number; // 771 -> 10601
declare function CC_LIST_GETENABLED(int0: number): any; // 1284 -> 10602
declare function IF_GETOP(int0: type_501, int1: component): string; // 864 -> 10603
declare function AUTOSETUP_SETCUSTOM(...args: any[]): any; // 881 -> 10604
declare function AUTOSETUP_SETLOW(...args: any[]): any; // 277 -> 10608
declare function SHOP_REQUESTDATASTATUS(): type_501; // 2248 -> 10609
declare function FPS_STATS(): [type_501, type_501, type_501]; // 943 -> 10610
declare function APPEND_NUM(string0: string, int0: number): string; // 605 -> 10611
declare function WORLDMAP_SETMAP_COORD_OVERRIDE(int0: maparea, int1: coordgrid): any; // 665 -> 10612
declare function WORLDMAP_GETMAP(int0: coordgrid): maparea; // 2301 -> 10613
declare function MAP_ISOWNER(string0: string): type_501; // 513 -> 10614
declare function TTV_LOGOUT(): type_501; // 752 -> 10615
declare function ACTIVECHATPHRASE_SETDYNAMICINT(int0: type_501, int1: int): any; // 209 -> 10616
declare function ACTIVECHATPHRASE_SETDYNAMICOBJ(int0: type_501, int1: obj): any; // 774 -> 10617
declare function IF_SETONCLICKREPEAT(int0: number, unknown: any, int1: number): any; // 1640 -> 10618
declare function IF_GETGRAPHICDIMENSIONS(int0: component): [int, int]; // 1557 -> 10621
declare function MIN_LONG(long0: BigInt, long1: BigInt): BigInt; // 253 -> 10622
declare function DATE_ISLEAPYEAR(int0: int): type_501; // 1657 -> 10623
declare function CC_ANIM_PLAY(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number): any; // 1123 -> 10624
declare function CC_ANIM_KILL(int0: number, int1: number): any; // 186 -> 10625
declare function CLAN_GETCHATUSERRANK(int0: int): int; // 1537 -> 10626
declare function CLAN_ISSELF(int0: int): type_501; // 1174 -> 10627
declare function CC_GETSCROLLY(int0: int): [int, int]; // 213 -> 10628
declare function CC_SETLINKPLAYERGROUP(int0: int, int1: type_501): any; // 157 -> 10629
declare function CC_SETLINKACTIVECLANCHANNEL(int0: int): any; // 1806 -> 10630
declare function CC_SETLINKFRIEND(int0: int): any; // 2247 -> 10631
declare function TTV_STREAM_GETQUALITY(): type_501; // 2109 -> 10633
declare function APPEND_CHAR(string0: string, int0: number): string; // 1985 -> 10634
declare function CHAR_ISPRINTABLE(int0: type_501): type_501; // 2166 -> 10635
declare function ACHIEVEMENT_SPRITE(int0: achievement): graphic; // 1960 -> 10636
declare function CAM2_GETLOOKATMODE(): type_501; // 880 -> 10637
declare function IF_GETCHARINDEXATPOS(int0: int, int1: int, int2: component): int; // 610 -> 10638
declare function MAP_QUICKCHAT(): type_501; // 257 -> 10639
declare function CC_SETONHORIZONTALPINCH(int0: type_501, int1: type_501, int2: int, int3: int, int4: type_501): [type_501, int]; // 2107 -> 10644
declare function IF_GRID_GETCELLHEIGHT(int0: component): int; // 2314 -> 10645
declare function IF_GETCHILDSPACING(int0: component): int; // 2210 -> 10646
declare function IF_GRID_GETNUMCOLUMNS(int0: number): number; // 616 -> 10647
declare function IF_GRID_GETNUMROWS(int0: number): number; // 1858 -> 10648
declare function CC_SETPARAM_STRING(int0: type_501, int1: type_501, int2: type_501, int3: type_501, int4: type_501): int; // 558 -> 10649
declare function NOTIFICATIONS_SENDGROUPEDLOCAL(string0: string, string1: string, int0: int, int1: number, string2: string, int2: number): int; // 2009 -> 10650
declare function TTV_LIVESTREAMS_GETSTREAM_NEXT(): [int, string, string, string, string]; // 1248 -> 10651
declare function TTV_LIVESTREAMS_GETSTREAM_START(): [number, string, string, string, string]; // 1127 -> 10652
declare function SHOP_GETPRODUCTDETAILS(int0: type_501, int1: int): [string, string, string, string, string, string, number, string]; // 1999 -> 10653
declare function SHOP_GETPRODUCTCOUNT(): number; // 1445 -> 10654
declare function SHOP_GETINDEXFORCATEGORYID(int0: number): any; // 146 -> 10655
declare function CAM2_SETSPRINGPROPERTIES(int0: int, int1: int, int2: int, int3: int): any; // 1423 -> 10656
declare function AUTOSETUP_DOSETUPSTATUS(): [type_501, int]; // 1193 -> 10657
declare function CC_GRID_GETNUMCOLUMNS(): number; // 682 -> 10658
declare function CC_GRID_GETNUMROWS(): number; // 1203 -> 10659
declare function USERDETAIL_LOBBY_MEMBERSHIP(): [int, int, type_501]; // 504 -> 10660
declare function BATTERY_ISCHARGING(): number; // 2049 -> 10661
declare function BATTERY_GETLEVELPERCENT(...args: any[]): any; // 1198 -> 10662
declare function USERDETAIL_LOBBY_RECOVERYDAY(): type_501; // 700 -> 10663
declare function CHATPHRASE_GETDYNAMICCOMMAND(int0: chatphrase, int1: int): type_501; // 909 -> 10664
declare function CHATPHRASE_GETDYNAMICCOMMANDCOUNT(int0: type_501, int1: type_501): any; // 1991 -> 10665
declare function GET_MOUSEBUTTONS(): [type_501, type_501, type_501]; // 920 -> 10667
declare function FULLSCREEN_ENTER(int0: int, int1: int): type_501; // 1864 -> 10668
declare function FULLSCREEN_MODECOUNT(): int; // 1920 -> 10669
declare function SETDEFAULTWINDOWMODE(...args: any[]): any; // 1907 -> 10670
declare function SETWINDOWMODE(int0: number): any; // 1690 -> 10671
declare function CC_COMBO_SELECT(int0: int, int1: type_501): type_501; // 870 -> 10672
declare function CC_COMBO_ADDENTRY(int0: int, string0: string): type_501; // 1175 -> 10673
declare function CC_COMBO_SETENTRIES(int0: cs2enum): any; // 424 -> 10674
declare function CC_LIST_SETISSELECTED(int0: int, int1: type_501, int2: type_501): any; // 1577 -> 10675
declare function CC_LIST_SETENTRIES(int0: cs2enum): any; // 789 -> 10676
declare function WORLDMAP_GETDISPLAYPOSITION(): [int, int]; // 1947 -> 10677
declare function IF_SLIDER_GETMINMAX(int0: int, int1: int): type_501; // 521 -> 10678
declare function WORLDMAP_GETDISPLAYCOORD(int0: coordgrid): [int, int]; // 2193 -> 10679
declare function ADDPERCENT(int0: int, int1: type_501): int; // 1760 -> 10680
declare function ARRAY_SORT(int0: int, int1: type_501, int2: type_501): any; // 2000 -> 10681
declare function ACTIVECLANSETTINGS_GETAFFINEDDISPLAYNAME(int0: number): string; // 421 -> 10682
declare function ACTIVECLANSETTINGS_GETCURRENTOWNER_SLOT(): number; // 761 -> 10683
declare function MODULO_LONG(long0: BigInt, long1: BigInt): BigInt; // 1783 -> 10687
declare function ACTIVECLANCHANNEL_GETCLANNAME(): string; // 2322 -> 10688
declare function CC_SETTARGETVERB(string0: string): any; // 1721 -> 10689
declare function USERDETAIL_LOBBY_UNREADMESSAGES(...args: any[]): any; // 1623 -> 10690
declare function SET_MENU_SCREENRECT(int0: int, int1: int, int2: int, int3: int): any; // 74 -> 10695
declare function IF_SETDRAGRENDERBEHAVIOUR(int0: type_501, int1: type_501): any; // 624 -> 10697
declare function GETDEFAULTWINDOWMODE(...args: any[]): any; // 387 -> 10698
declare function CHAT_GETNEXTUID(int0: int): int; // 1259 -> 10699
declare function IGNORE_GETNOTES(int0: int): string; // 1703 -> 10700
declare function FRIEND_GETNOTES(int0: int): string; // 2179 -> 10701
declare function IF_NPC_SETCUSTOMBODYMODEL(int0: int, int1: model, int2: type_501): any; // 1815 -> 10702
declare function USERDETAIL_LOBBY_EMAILSTATUS(): number; // 2262 -> 10703
declare function PARALINE(string0: string, int0: fontmetrics, int1: int, int2: number): string; // 1874 -> 10704
declare function CAM2_SETLOOKATORIENTATION_XROTATION(int0: int): any; // 1534 -> 10705
declare function CAM2_SETLOOKATORIENTATION_YROTATION(int0: int): any; // 1452 -> 10706
declare function CAM2_SETLOOKATORIENTATION_ZMOVEMENT(int0: int): any; // 2324 -> 10707
declare function CAM2_SETLOOKATORIENTATION_XMOVEMENT(int0: int): any; // 1549 -> 10708
declare function DB_FIND_REFINE(int0: type_501, int1: int, int2: type_501): int; // 782 -> 10709
declare function LOBBY_ENTERLOBBY(string0: string, string1: string, string2: string, int0: number): any; // 2027 -> 10710
declare function INTERPOLATE(int0: int, int1: int, int2: int, int3: int, int4: int): int; // 1687 -> 10711
declare function PRELOAD_PERCENT(): int; // 1770 -> 10712
declare function CC_GETSCROLLHEIGHT(): int; // 214 -> 10713
declare function CC_TEXT_SETTRANS(...args: any[]): any; // 1691 -> 10714
declare function TTV_STREAM_STOP(...args: any[]): any; // 27 -> 10715
declare function QUEST_GETMEMBERS(int0: quest): boolean; // 758 -> 10716
declare function CAM_DEC_X(...args: any[]): any; // 617 -> 10717
declare function CAM_INC_X(...args: any[]): any; // 1609 -> 10718
declare function CAM_INC_Y(...args: any[]): any; // 977 -> 10719
declare function CAM_DEC_Y(...args: any[]): any; // 1794 -> 10720
declare function TTV_STREAM_SETTITLE(string0: string): int; // 1754 -> 10721
declare function TTV_STREAM_START(int0: int, int1: int, int2: int, int3: type_501): int; // 661 -> 10722
declare function CC_SETONSTATTRANSMIT(int0: type_501, unknown: any): any; // 1738 -> 10723
declare function SHOP_ISPRODUCTAVAILABLE(int0: type_501, int1: int): type_501; // 174 -> 10725
declare function INVOTHER_GETNUM(int0: inv, int1: int): int; // 324 -> 10726
declare function QUEST_POINTS(int0: quest): int; // 1866 -> 10727
declare function ACHIEVEMENT_GETSUBCATCOUNT(int0: category, int1: type_501): type_501; // 897 -> 10728
declare function FRIEND_COUNT(): int; // 503 -> 10729
declare function CC_SETALPHA(int0: type_501): any; // 13 -> 10730
declare function LOGIN_ACCOUNTAPPEAL(string0: string): type_501; // 1564 -> 10732
declare function CC_SETONTARGETLEAVE(...args: any[]): any; // 1768 -> 10733
declare function CC_SETONTARGETENTER(int0: number, unknown: any): any; // 1786 -> 10734
declare function CLIENTOPTION_CANMOD(int0: int): type_501; // 609 -> 10736
declare function CLIENTOPTION_EXISTS(int0: int): type_501; // 239 -> 10737
declare function IF_GRID_GETLAYOUTPARAMS(int0: component): [type_501, int, int]; // 1016 -> 10738
declare function ACTIVECLANCHANNEL_GETUSERDISPLAYNAME(int0: int): string; // 1835 -> 10739
declare function ACTIVECLANCHANNEL_GETUSERCOUNT(): int; // 1413 -> 10740
declare function ACHIEVEMENT_GETMEMBERS(int0: achievement): boolean; // 821 -> 10741
declare function NOT(int0: int, int1: int): [int, int]; // 2183 -> 10742
declare function TTV_WEBCAM_GETCAP_BYINDEX(int0: int, int1: int): [int, int, int, int, int]; // 2165 -> 10743
declare function TTV_WEBCAM_GETCAP_BYUNIQUEID(int0: int, int1: int): [int, int, int, int, int]; // 406 -> 10744
declare function TTV_WEBCAM_GETCAP_COUNT(int0: int): int; // 354 -> 10745
declare function DB_FIND_GET(int0: int): dbrow; // 246 -> 10746
declare function WORLDLIST_SORT(int0: int, int1: boolean, int2: int, int3: boolean): any; // 1468 -> 10747
declare function CC_SETRETEX(int0: type_501, int1: type_501, int2: material): any; // 2079 -> 10749
declare function IF_SETOBJECT_LONG(int0: type_501, long0: BigInt, int1: number): any; // 599 -> 10750
declare function TTV_WEBCAM_GETDEVICE_BYINDEX(int0: int): [int, string, string]; // 170 -> 10751
declare function TTV_WEBCAM_GETDEVICE_COUNT(): int; // 1135 -> 10752
declare function TTV_WEBCAM_SUPPORTED(...args: any[]): any; // 2150 -> 10753
declare function CC_SETCLICKMASK(int0: type_501): any; // 32 -> 10754
declare function IF_SETTARGETCURSORS(int0: cursor, int1: cursor, int2: type_501): any; // 392 -> 10759
declare function SOUND_SYNTH_VOLUME(int0: type_501, int1: type_501, int2: type_501, int3: type_501): any; // 1380 -> 10760
declare function TTV_WEBCAM_FLIP(int0: type_501, int1: type_501): any; // 1750 -> 10763
declare function IF_GETCHARPOSATINDEX(int0: int, int1: component): [int, int]; // 1048 -> 10765
declare function CC_NPC_SETCUSTOMBODYMODEL(int0: int, int1: model): any; // 933 -> 10766
declare function PRELOAD_DOWNLOAD_RATE(): [string, string, string, string, string, string, string, number]; // 952 -> 10767
declare function PRELOAD_DOWNLOAD_TOTALSIZE(...args: any[]): any; // 423 -> 10768
declare function PRELOAD_DOWNLOAD_DOWNLOADEDSIZE(string0: string, string1: string, string2: string): any; // 1621 -> 10769
declare function PRELOAD_PROGRESS(): int; // 2033 -> 10770
declare function PRELOAD_DOWNLOAD_COMPLETE(): type_501; // 1204 -> 10771
declare function FROMDATE(int0: number): any; // 403 -> 10772
declare function PLAYER_GROUP_GET_MAX_SIZE(string0: string, string1: string): [string, string, number]; // 1910 -> 10773
declare function VIDEO_ADVERT_PLAY(int0: type_501): type_501; // 862 -> 10774
declare function VIDEO_ADVERT_HAS_FINISHED(): type_501; // 733 -> 10775
declare function IGNORE_COUNT(): int; // 645 -> 10776
declare function WORLDMAP_GETSIZE(): [int, int]; // 2285 -> 10777
declare function IF_SETONSTORETRANSMIT(int0: int): [int, string]; // 2195 -> 10779
declare function IGNORE_GETNAME_UNFILTERED(int0: number, int1: number, int2: number): any; // 1156 -> 10780
declare function IF_RESETMODELLIGHTING(int0: component): any; // 978 -> 10781
declare function WORLDMAP_FLASHELEMENTCATEGORY(int0: type_501): any; // 826 -> 10782
declare function IF_SETTILING(int0: type_501, int1: component): any; // 535 -> 10783
declare function STOCKMARKET_GETOFFERTYPE(int0: int, int1: type_501): int; // 330 -> 10784
declare function CREATE_CONNECT_REPLY(): type_501; // 584 -> 10786
declare function CC_GETABSOLUTEY(): int; // 834 -> 10787
declare function CC_SETTARGETCURSORS(int0: cursor, int1: cursor): any; // 305 -> 10788
declare function CC_SETTARGETOPCURSOR(int0: cursor): any; // 271 -> 10789
declare function OC_TRADEABLE(int0: obj): type_501; // 1395 -> 10790
declare function CHAT_SENDPRIVATE(string0: string, string1: string): any; // 136 -> 10791
declare function WORLDMAP_GETCONFIGBOUNDS(int0: maparea): [int, int, int, int]; // 767 -> 10794
declare function WORLDMAP_3DVIEW_GETCOORDFINE(int0: number, int1: number, int2: number): any; // 2283 -> 10795
declare function PLAYER_GROUP_BANNED_GET_DISPLAYNAME(int0: int): string; // 501 -> 10796
declare function PLAYER_GROUP_BANNED_COUNT(...args: any[]): any; // 563 -> 10797
declare function lc_getparam(int0: loc, int1: type_501): type_501; // 2057 -> 10798
declare function CC_SETOBJECT_LONG(int0: obj, long0: BigInt): any; // 1348 -> 10799
declare function CC_SETMODELORIGIN(int0: type_501, int1: type_501): any; // 1477 -> 10800
declare function STOCKMARKET_ISOFFERADDING(int0: int, int1: type_501): type_501; // 1536 -> 10801
declare function STOCKMARKET_GETOFFERCOMPLETEDGOLD(): BigInt; // 1082 -> 10802
declare function STOCKMARKET_GETOFFERCOMPLETEDCOUNT(int0: int, int1: type_501): int; // 371 -> 10803
declare function SETOBJ(int0: type_501, int1: type_501): any; // 2069 -> 10804
declare function IF_NPC_SETCUSTOMRECOL(int0: number, int1: number, int2: number): any; // 1505 -> 10805
declare function OS_ISMAC(): type_501; // 2174 -> 10806
declare function IF_SETONHOLD(...args: any[]): any; // 1441 -> 10807
declare function CC_SETLINKFRIENDCHAT(int0: int): any; // 1576 -> 10808
declare function PLAYER_GROUP_GET_DISPLAYNAME(): string; // 235 -> 10809
declare function CHATPHRASE_GETTEXT(int0: chatphrase): string; // 2254 -> 10810
declare function OC_FINDNEXT(): obj; // 332 -> 10811
declare function OC_FIND(string0: string, int0: number): int; // 1765 -> 10812
declare function WORLDMAP_LISTELEMENT_NEXT(): [type_501, coordgrid]; // 2230 -> 10815
declare function MEC_TEXT(int0: type_501): string; // 1957 -> 10816
declare function WORLDMAP_LISTELEMENT_START(): [number, number]; // 309 -> 10817
declare function FRIEND_GETRANK(int0: number): any; // 1552 -> 10818
declare function CHATPHRASE_FINDNEXT(): chatphrase; // 329 -> 10819
declare function CHATPHRASE_FIND(string0: string, int0: number): int; // 14 -> 10820
declare function TEXT_GENDER(string0: string, string1: string, string2: string): [string, string]; // 2144 -> 10821
declare function TTV_LOGIN_GETSTATE(): type_501; // 1478 -> 10822
declare function OS_ISLINUX(): type_501; // 1902 -> 10823
declare function OS_ISWINDOWS(): type_501; // 2321 -> 10824
declare function TTV_HASPREREQUISITES(): type_501; // 1647 -> 10825
declare function TTV_LIBRARY_GETSTATE(): type_501; // 1131 -> 10826
declare function USERDETAIL_LOBBY_LASTLOGINDAY(): int; // 1337 -> 10834
declare function ATAN2_DEG(int0: int, int1: int): int; // 107 -> 10835
declare function CC_GETABSOLUTEX(): int; // 1288 -> 10842
declare function WORLDMAP_COORDINMAP(int0: coordgrid, int1: maparea): type_501; // 872 -> 10844
declare function CLAN_KICKUSER(string0: string): any; // 1496 -> 10845
declare function CC_RADIOGROUP_ADDOPTION(...args: any[]): any; // 63 -> 10849
declare function CC_SETLINEWID(int0: int): any; // 1085 -> 10851
declare function CC_SETLINEDIRECTION(int0: type_501): any; // 1942 -> 10852
declare function CLEARBIT_RANGE(int0: int, int1: type_501, int2: type_501): int; // 1610 -> 10853
declare function LOGIN_LAST_TRANSFER_REPLY(): [type_501, type_501, type_501]; // 1032 -> 10854
declare function USERDETAIL_LOBBY_GRACEEXPIRY(): number; // 762 -> 10855
declare function USERDETAIL_LOBBY_CCEXPIRY(...args: any[]): any; // 1056 -> 10856
declare function CONSOLE_ENABLESNOW(...args: any[]): any; // 2233 -> 10860
declare function SETUP_MESSAGEBOX(int0: type_501, int1: type_501, int2: type_501, int3: type_501, int4: type_501, int5: type_501, int6: type_501, int7: type_501, int8: type_501, int9: type_501, int10: type_501): any; // 2240 -> 10861
declare function PLAYER_GROUP_GET_OVERALL_STATUS(): type_501; // 2141 -> 10862
declare function IF_SETLINEDIRECTION(int0: type_501, int1: component): any; // 1825 -> 10864
declare function ACHIEVEMENT_FINDPARENTS(int0: achievement): type_501; // 1642 -> 10865
declare function CHAR_TOLOWERCASE(string0: string, int0: number): [string, number]; // 1868 -> 10866
declare function CHAR_ISALPHANUMERIC(int0: type_501): type_501; // 471 -> 10867
declare function ACTIVECLANCHANNEL_GETSORTEDUSERSLOT(int0: int): int; // 2035 -> 10868
declare function CHATPHRASE_GETAUTORESPONSE(int0: chatphrase, int1: int): chatphrase; // 441 -> 10869
declare function FRIEND_GETWORLDNAME(int0: int): string; // 1356 -> 10875
declare function CC_SETRECOL(int0: int, int1: int, int2: int): any; // 673 -> 10880
declare function FRIEND_IS_REFERRED(int0: int): type_501; // 635 -> 10882
declare function FRIEND_IS_REFERRER(int0: int): type_501; // 1165 -> 10883
declare function CHATCAT_GETPHRASE(int0: chatcat, int1: int): chatphrase; // 1458 -> 10884
declare function CHAR_ISNUMERIC(int0: type_501): type_501; // 2239 -> 10885
declare function CHATCAT_GETSUBCAT(int0: chatcat, int1: int): chatcat; // 1774 -> 10886
declare function CHAR_TOUPPERCASE(int0: type_501): type_501; // 1827 -> 10887
declare function CHATCAT_GETSUBCATSHORTCUT(int0: chatcat, int1: int): type_501; // 1295 -> 10888
declare function CHATCAT_GETPHRASECOUNT(): number; // 262 -> 10889
declare function CHATCAT_GETSUBCATCOUNT(int0: number): any; // 2149 -> 10890
declare function PLAYER_GROUP_MEMBER_GET_LAST_SEEN_NODE_ID(int0: int): int; // 1364 -> 10936
declare function PLAYER_GROUP_MEMBER_GET_TEAM(int0: int): int; // 341 -> 10937
declare function PLAYER_GROUP_MEMBER_GET_SAME_WORLD_VAR(int0: int, int1: type_501, int2: type_501): int; // 2206 -> 10938
declare function PLAYER_GROUP_MEMBER_IS_ONLINE(int0: int): type_501; // 802 -> 10939
declare function CLAN_GETCHATOWNERNAME(): string; // 452 -> 10940
declare function CLAN_GETCHATUSERNAME_UNFILTERED(int0: number): string; // 1660 -> 10941
declare function CLAN_GETCHATUSERNAME(int0: number): string; // 164 -> 10942
declare function TELEMETRY_GET_COLUMN_COUNT(int0: int): int; // 953 -> 10957
declare function TELEMETRY_IS_ROW_PINNED(int0: int, int1: int): type_501; // 1841 -> 10958
declare function TELEMETRY_GET_ROW_ID(int0: int, int1: int): int; // 981 -> 10959
declare function TELEMETRY_GET_COLUMN_ID(int0: int, int1: int): int; // 1961 -> 10960
declare function TELEMETRY_GET_ROW_COUNT(int0: int): int; // 1676 -> 10961
declare function TELEMETRY_GET_GROUP_ID(int0: int): int; // 375 -> 10962
declare function TELEMETRY_GET_GROUP_COUNT(): int; // 1177 -> 10963
declare function WORLDMAP_GETDISABLEELEMENTS(): type_501; // 2338 -> 10964
declare function WORLDMAP_3DVIEW_DISABLE(...args: any[]): any; // 433 -> 10966
declare function WORLDMAP_3DVIEW_ACTIVE(): number; // 1444 -> 10967
declare function CAM2_SETLOOKATMAXSPEED_AXIS(...args: any[]): any; // 236 -> 10968
declare function CAM2_SETLOOKATACCELERATION_AXIS(...args: any[]): any; // 1297 -> 10969
declare function CAM2_SETPOSITIONMAXSPEED_AXIS(...args: any[]): any; // 2028 -> 10970
declare function CAM2_SETPOSITIONACCELERATION_AXIS(...args: any[]): any; // 614 -> 10971
declare function CAM2_SETSNAPDISTANCES(...args: any[]): any; // 50 -> 10972
declare function CAM2_ENABLE(...args: any[]): any; // 1554 -> 10973
declare function WORLDMAP_3DVIEW_ENABLE(int0: number): any; // 1599 -> 10974
declare function CREATE_EMAIL_VALIDATE_REPLY(): type_501; // 1402 -> 10975
declare function CAM2_RESETSNAPDISTANCES(...args: any[]): any; // 1034 -> 10977
declare function unk10978(int0: number): any; // 525 -> 10978
declare function unk10981(int0: number): number; // 1370 -> 10981
declare function unk10982(long0: BigInt, int0: number): number; // 559 -> 10982
declare function unk10983(int0: number): string; // 1886 -> 10983
declare function unk10984(int0: number): number; // 552 -> 10984
declare function unk10985(int0: number, int1: number, int2: number): number; // 289 -> 10985
declare function unk10986(int0: number): number; // 287 -> 10986
declare function unk10987(...args: any[]): any; // 1995 -> 10987
declare function unk10988(int0: number, int1: number): number; // 961 -> 10988
declare function unk10989(): number; // 1397 -> 10989
declare function unk10990(...args: any[]): any; // 901 -> 10990
declare function unk10992(string0: string, int0: number, int1: number, int2: number): any; // 992 -> 10992
declare function unk10993(int0: number): number; // 801 -> 10993
declare function unk10994(int0: number, int1: number, int2: number): any; // 585 -> 10994
declare function unk10995(int0: number): any; // 1700 -> 10995
declare function unk10996(): number; // 2089 -> 10996
declare function unk10997(int0: number): any; // 397 -> 10997
declare function unk10998(...args: any[]): any; // 315 -> 10998
declare function unk10999(int0: number, int1: number): number; // 941 -> 10999
declare function unk11000(string0: string): any; // 472 -> 11000
declare function unk11001(): number; // 914 -> 11001
declare function unk11002(): number; // 72 -> 11002
declare function unk11003(): number; // 2021 -> 11003
declare function unk11004(...args: any[]): any; // 985 -> 11004
declare function unk11005(int0: number): any; // 482 -> 11005
declare function unk11006(int0: number): any; // 18 -> 11006
declare function unk11007(int0: number): any; // 883 -> 11007
declare function unk11008(int0: number): any; // 1924 -> 11008
declare function unk11009(...args: any[]): any; // 1019 -> 11009
declare function unk11010(int0: number, int1: number, unknown: any, int2: number): any; // 2198 -> 11010
declare function unk11011(int0: number, int1: number, int2: number): number; // 448 -> 11011
declare function unk11012(string0: string, int0: number, int1: number): any; // 1190 -> 11012
declare function unk11013(int0: number, int1: number, int2: number, int3: number): any; // 1596 -> 11013
declare function unk11014(int0: number): any; // 55 -> 11014
declare function unk11015(): number; // 1952 -> 11015
declare function unk11016(string0: string): any; // 1588 -> 11016
declare function unk11017(int0: number): number; // 389 -> 11017
declare function unk11018(int0: number, int1: number): number; // 167 -> 11018
declare function unk11019(int0: number, int1: number): any; // 410 -> 11019
declare function unk11020(int0: number): string; // 938 -> 11020
declare function unk11021(string0: string): string; // 790 -> 11021
declare function unk11022(string0: string): number; // 997 -> 11022
declare function unk11023(int0: number, int1: number, int2: number): any; // 1322 -> 11023
declare function unk11025(int0: number): number; // 386 -> 11025
declare function unk11026(int0: number): number; // 481 -> 11026
declare function unk11027(int0: number, string0: string): number; // 263 -> 11027
declare function unk11028(long0: BigInt, int0: number): BigInt; // 1850 -> 11028
declare function unk11029(long0: BigInt, int0: number): BigInt; // 2015 -> 11029
declare function unk11030(int0: number, unknown: any): any; // 1375 -> 11030
declare function unk11031(string0: string): number; // 140 -> 11031
declare function unk11032(int0: number, int1: number): number; // 1634 -> 11032
declare function unk11033(string0: string, int0: number): [number, number, number, BigInt, BigInt, number, BigInt, number, number, number, number, number, number]; // 188 -> 11033
declare function unk11034(int0: number, int1: number, int2: number): number; // 549 -> 11034
declare function unk11035(int0: number, int1: number, int2: number): number; // 1912 -> 11035
declare function unk11036(int0: number, int1: number): number; // 1471 -> 11036
declare function unk11037(int0: number): number; // 4 -> 11037
declare function unk11038(...args: any[]): any; // 923 -> 11038
declare function unk11039(int0: number): any; // 1246 -> 11039
declare function unk11040(int0: number, unknown: any): any; // 1344 -> 11040
declare function unk11041(int0: number): any; // 2077 -> 11041
declare function unk11042(int0: number, int1: number): any; // 2217 -> 11042
declare function unk11043(int0: number): any; // 1851 -> 11043
declare function unk11044(...args: any[]): any; // 1927 -> 11044
declare function unk11045(): number; // 56 -> 11045
declare function unk11046(int0: number): any; // 594 -> 11046
declare function unk11047(...args: any[]): any; // 975 -> 11047
declare function unk11048(int0: number): any; // 485 -> 11048
declare function unk11049(string0: string, string1: string, string2: string, int0: number): number; // 1070 -> 11049
declare function unk11050(int0: number, int1: number, int2: number, int3: number): number; // 1843 -> 11050
declare function unk11051(): [number, number]; // 443 -> 11051
declare function unk11052(int0: number): number; // 1800 -> 11052
declare function unk11053(): number; // 798 -> 11053
declare function unk11054(long0: BigInt, int0: number): string; // 114 -> 11054
declare function unk11055(...args: any[]): any; // 1923 -> 11055
declare function unk11056(int0: number): any; // 2055 -> 11056
declare function unk11057(int0: number): any; // 1553 -> 11057
declare function unk11058(...args: any[]): any; // 1345 -> 11058
declare function unk11059(int0: number): [number, string, number, string, string, string, string, number, string, number, number]; // 2106 -> 11059
declare function unk11060(...args: any[]): any; // 917 -> 11060
declare function unk11061(int0: number): number; // 1084 -> 11061
declare function unk11062(...args: any[]): any; // 1472 -> 11062
declare function unk11063(...args: any[]): any; // 736 -> 11063
declare function unk11064(...args: any[]): any; // 894 -> 11064
declare function unk11065(int0: number, int1: number): number; // 382 -> 11065
declare function unk11066(int0: number): number; // 1829 -> 11066
declare function unk11067(int0: number): number; // 279 -> 11067
declare function unk11068(int0: number): number; // 1325 -> 11068
declare function unk11069(int0: number): number; // 2094 -> 11069
declare function unk11070(int0: number, int1: number): number; // 64 -> 11070
declare function unk11071(int0: number): any; // 230 -> 11071
declare function unk11072(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number): any; // 148 -> 11072
declare function unk11073(int0: number, int1: number, int2: number): number; // 1004 -> 11073
declare function unk11074(int0: number): number; // 668 -> 11074
declare function unk11075(int0: number): number; // 357 -> 11075
declare function unk11076(): number; // 1024 -> 11076
declare function unk11077(): number; // 1735 -> 11077
declare function unk11078(int0: number): [number, number]; // 550 -> 11078
declare function unk11079(): number; // 539 -> 11079
declare function unk11080(int0: number): [number, number]; // 1630 -> 11080
declare function unk11081(int0: number, int1: number): string; // 2142 -> 11081
declare function unk11082(string0: string, string1: string, string2: string, int0: number): any; // 1021 -> 11082
declare function unk11083(int0: number, int1: number, int2: number, int3: number, int4: number): any; // 1291 -> 11083
declare function unk11084(int0: number, string0: string, string1: string): any; // 1569 -> 11084
declare function unk11085(string0: string, string1: string): number; // 873 -> 11085
declare function unk11086(int0: number): any; // 2129 -> 11086
declare function unk11087(int0: number, int1: number, int2: number): any; // 980 -> 11087
declare function unk11088(int0: number, string0: string, int1: number, int2: number): any; // 178 -> 11088
declare function unk11089(int0: number, int1: number): number; // 1387 -> 11089
declare function unk11090(int0: number, int1: number): number; // 1143 -> 11090
declare function unk11091(int0: number, int1: number): number; // 1330 -> 11091
declare function unk11092(int0: number, int1: number): number; // 1618 -> 11092
declare function unk11093(int0: number, int1: number): number; // 1746 -> 11093
declare function unk11094(int0: number, int1: number): number; // 216 -> 11094
declare function unk11095(int0: number, int1: number): number; // 1366 -> 11095
declare function unk11096(int0: number): number; // 1653 -> 11096
declare function unk11097(int0: number): number; // 1194 -> 11097
declare function unk11098(int0: number, int1: number): any; // 1286 -> 11098
declare function unk11099(...args: any[]): any; // 684 -> 11099
declare function unk11100(int0: number, string0: string): any; // 1526 -> 11100
declare function unk11101(): [number, number, string, number, string, number, number, string]; // 1359 -> 11101
declare function unk11102(): [number, number, string, number, string, number, number, string]; // 792 -> 11102
declare function unk11103(): number; // 202 -> 11103
declare function unk11104(): number; // 757 -> 11104
declare function unk11105(): [number, string, string]; // 1570 -> 11105
declare function unk11106(): [number, string, string, string]; // 796 -> 11106
declare function unk11107(int0: number): any; // 1061 -> 11107
declare function unk11108(...args: any[]): any; // 795 -> 11108
declare function unk11109(int0: number, int1: number, int2: number): any; // 1062 -> 11109
declare function unk11110(...args: any[]): any; // 543 -> 11110
declare function unk11111(string0: string, string1: string): any; // 839 -> 11111
declare function unk11112(): number; // 1506 -> 11112
declare function unk11113(int0: number): number; // 1620 -> 11113
declare function unk11114(int0: number, int1: number): any; // 2014 -> 11114
declare function unk11115(): number; // 871 -> 11115
declare function unk11116(): number; // 560 -> 11116
declare function unk11117(): number; // 523 -> 11117
declare function unk11118(): number; // 1384 -> 11118
declare function unk11119(int0: number, unknown: any): any; // 2110 -> 11119
declare function unk11120(int0: number): number; // 886 -> 11120
declare function unk11121(string0: string): number; // 714 -> 11121
declare function unk11122(int0: number): number; // 2145 -> 11122
declare function unk11123(int0: number): number; // 2085 -> 11123
declare function unk11124(...args: any[]): any; // 1451 -> 11124
declare function unk11125(int0: number): any; // 1136 -> 11125
declare function unk11126(): number; // 1113 -> 11126
declare function unk11127(int0: number): number; // 1087 -> 11127
declare function unk11128(string0: string): any; // 478 -> 11128
declare function unk11129(string0: string, int0: number): any; // 1118 -> 11129
declare function unk11130(...args: any[]): any; // 1658 -> 11130
declare function unk11131(...args: any[]): any; // 929 -> 11131
declare function unk11132(int0: number): number; // 1324 -> 11132
declare function unk11133(int0: number): [number, number]; // 1592 -> 11133
declare function unk11134(int0: number, int1: number, int2: number): number; // 1522 -> 11134
declare function unk11135(int0: number, int1: number, int2: number): number; // 498 -> 11135
declare function unk11136(int0: number, int1: number, int2: number): any; // 198 -> 11136
declare function unk11137(int0: number, int1: number): number; // 2056 -> 11137
declare function unk11138(int0: number, int1: number, int2: number): number; // 1982 -> 11138
declare function unk11139(int0: number, int1: number, int2: number): any; // 2046 -> 11139
declare function unk11140(int0: number, int1: number): number; // 1408 -> 11140
declare function unk11141(int0: number, int1: number, int2: number): number; // 1761 -> 11141
declare function unk11142(int0: number, int1: number, int2: number): any; // 583 -> 11142
declare function unk11143(int0: number, int1: number): number; // 2042 -> 11143
declare function unk11144(int0: number, int1: number, int2: number): number; // 1124 -> 11144
declare function unk11145(int0: number, int1: number, int2: number): any; // 1889 -> 11145
declare function unk11146(int0: number, int1: number): number; // 1431 -> 11146
declare function unk11147(int0: number, int1: number, int2: number): number; // 428 -> 11147
declare function unk11148(int0: number, int1: number, int2: number): any; // 1475 -> 11148
declare function unk11149(): number; // 183 -> 11149
declare function unk11150(int0: number, int1: number): any; // 1425 -> 11150
declare function unk11151(...args: any[]): any; // 1810 -> 11151
declare function unk11152(int0: number): number; // 1341 -> 11152
declare function unk11153(int0: number, int1: number): any; // 177 -> 11153
declare function unk11154(int0: number, int1: number): any; // 838 -> 11154
declare function unk11155(int0: number, int1: number): any; // 195 -> 11155
declare function unk11156(int0: number, int1: number): any; // 269 -> 11156
declare function unk11157(int0: number, int1: number): any; // 841 -> 11157
declare function unk11158(): number; // 368 -> 11158
declare function unk11159(): number; // 7 -> 11159
declare function unk11160(): number; // 1574 -> 11160
declare function unk11161(...args: any[]): any; // 1415 -> 11161
declare function unk11162(): number; // 2329 -> 11162
declare function unk11163(...args: any[]): any; // 1071 -> 11163
declare function unk11164(...args: any[]): any; // 707 -> 11164
declare function unk11165(int0: number): any; // 404 -> 11165
declare function unk11166(...args: any[]): any; // 134 -> 11166
declare function unk11167(...args: any[]): any; // 601 -> 11167
declare function unk11168(int0: number, int1: number, int2: number): any; // 1749 -> 11168
declare function unk11169(int0: number): number; // 2282 -> 11169
declare function unk11170(int0: number): [number, number]; // 1627 -> 11170
declare function unk11171(int0: number): number; // 434 -> 11171
declare function unk11172(int0: number, int1: number, int2: number): number; // 1161 -> 11172
declare function unk11174(...args: any[]): any; // 1651 -> 11174
declare function unk11175(...args: any[]): any; // 57 -> 11175
declare function unk11176(...args: any[]): any; // 1719 -> 11176
declare function unk11177(...args: any[]): any; // 608 -> 11177
declare function unk11178(...args: any[]): any; // 1421 -> 11178
declare function unk11179(...args: any[]): any; // 1449 -> 11179
declare function unk11180(...args: any[]): any; // 1112 -> 11180
declare function unk11181(...args: any[]): any; // 385 -> 11181
declare function unk11182(...args: any[]): any; // 1673 -> 11182
declare function unk11183(...args: any[]): any; // 1338 -> 11183
declare function unk11184(...args: any[]): any; // 760 -> 11184
declare function unk11185(...args: any[]): any; // 717 -> 11185
declare function unk11186(...args: any[]): any; // 2045 -> 11186
declare function unk11187(...args: any[]): any; // 623 -> 11187
declare function unk11188(...args: any[]): any; // 2221 -> 11188
declare function unk11189(...args: any[]): any; // 26 -> 11189
