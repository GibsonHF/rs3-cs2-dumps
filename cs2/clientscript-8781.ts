//
function script8781(int0: number): void {
    if ((int0 == -1)) {
        var int0 = 8;
    };
    if (((script8699(int0) != 1) && (int0 == 8))) {
        script193(1);
        return;
    };
    IF_SETHIDE(true, comp(276, 16));  // toplevel_v2_mobile:settings_mobile
    script8306();
    script8792();
    if ((script6431() == 1)) {
        varbitclient_32705 = 0;
        IF_SETCOLOUR(0, comp(1477, 27));  // toplevel_v2:background_colour
        script8352();
        script13892();
        script8784();
        return;
    };
    if ((varbitplayer_27169 == 1)) {
        varbitclient_32705 = 0;
        IF_SETCOLOUR(0, comp(1477, 27));  // toplevel_v2:background_colour
        script9943();
        script8784();
        return;
    };
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = -1;
    var int18 = -1;
    var int19 = -1;
    varclient_3474 = 0;
    IF_SETCOLOUR(0, comp(1477, 27));  // toplevel_v2:background_colour
    script8352();
    int15 = (ENUM_GETOUTPUTCOUNT(7717 as cs2enum) - 1);
    var int20 = int0;
    if ((((int0 == 8) && (varclient_3477 == false)) && (script20475() == 0))) {
        switch (varclient_8372) {
            case 15:
            case 16:
            case 17: {
                int0 = script16635(15, 0);
                int20 = 8;
                break;
            }
        };
    };
    script21742();
    int14 = [];
    if (((int0 == 8) && (varclient_3477 == 0))) {
        switch (varclient_8372) {
            case 15:
            case 16:
            case 17: {
                int13 = 1;
                break;
            }
        };
    };
    while ((int15 >= 0)) {
        int16 = enum_getvalue(0, 0, 7717, int15);
        int17 = script10405(int16);
        if ((int17 != -1)) {
            int18 = struct_getparam(int17, 3503);
            if ((int18 != -1)) {
                [int1, int2, int3, int4, int5, int6, int7, int8, int9, int10, int11] = script8701(int0, int16);
                if ((int14 == 1)) {
                    switch (int16) {
                        case 1003: {
                            if ((int14 == 1)) {
                                [int1, int2, int3, int4, int5, int6, int7, int8, int12, int12, int12] = script8701(varclient_8372, int16);
                            };
                            break;
                        }
                        case 1032:
                        case 1033:
                        case 1034:
                        case 1035: {
                            [int1, int2, int3, int4, int5, int6, int7, int8, int12, int12, int12] = script8701(varclient_8372, int16);
                            break;
                        }
                    };
                } else if ((((int13 == 1) && (int1 == 2048)) && (int2 == 4095))) {
                    switch (int16) {
                        case 1003: {
                            if ((int14 == 1)) {
                                [int1, int2, int3, int4, int5, int6, int7, int8, int12, int12, int12] = script8701(varclient_8372, int16);
                            };
                            break;
                        }
                        case 1032:
                        case 1033:
                        case 1034:
                        case 1035: {
                            [int1, int2, int3, int4, int5, int6, int7, int8, int12, int12, int12] = script8701(varclient_8372, int16);
                            break;
                        }
                    };
                };
                int9 = script20525(int16, int0, int20, int9);
                if (((struct_getparam(int17, 3526) == 1) || (script20451(int17) != 0))) {
                    int19 = script1886(int16);
                    script16000(int0, int16);
                    switch (int16) {
                        case 1032: {
                            if ((((varbitplayer_27170 != 0) || (varbitplayer_29138 == 0)) || (varbitplayer_29138 > script11803()))) {
                                int9 = 0;
                            };
                            break;
                        }
                        case 1033: {
                            if ((((varbitplayer_27170 != 0) || (varbitplayer_29139 == 0)) || (varbitplayer_29139 > script11803()))) {
                                int9 = 0;
                            };
                            break;
                        }
                        case 1034: {
                            if ((((varbitplayer_27170 != 0) || (varbitplayer_29140 == 0)) || (varbitplayer_29140 > script11803()))) {
                                int9 = 0;
                            };
                            break;
                        }
                        case 1035: {
                            if ((((varbitplayer_27170 != 0) || (varbitplayer_29141 == 0)) || (varbitplayer_29141 > script11803()))) {
                                int9 = 0;
                            };
                            break;
                        }
                        case 1042:
                        case 1043:
                        case 1044:
                        case 1048: {
                            int9 = 0;
                            break;
                        }
                    };
                    if (((int9 == 0) || (int16 == 1008))) {
                        IF_SETHIDE(true, int18);
                    } else {
                        IF_SETHIDE(false, int18);
                        varclient_3474 = (varclient_3474 + 1);
                    };
                    if ((script8137(int16) == 0)) {
                        int5 = MIN(int5, IF_GETWIDTH(int19));
                        int6 = MIN(int6, IF_GETHEIGHT(int19));
                    } else {
                        [int5, int6] = script8140(int16, int7, int8);
                    };
                    int1 = script8711(int1, int3, int5, IF_GETWIDTH(int19));
                    int2 = script8711(int2, int4, int6, IF_GETHEIGHT(int19));
                    IF_SETPOSITION(int1, int2, 0, 0, int18);
                    IF_SETSIZE(int5, int6, 0, 0, int18);
                    if ((IF_GETTRANS(int18) != int10)) {
                        IF_SETTRANS(int10, int18);
                        script8411(int16, 0);
                    };
                    if ((int9 == 1)) {
                        if ((struct_getparam(int17, 3521) == 1)) {
                            if ((int10 == 1)) {
                                script8361(int16);
                            } else {
                                script8350(int20, int16, 1);
                            };
                        };
                        if ((int16 != 1008)) {
                            IF_SETONRESIZE(callback(script8782, int16, (int15 - 1), -2147483645, IF_GETX(int18), IF_GETY(int18), IF_GETWIDTH(int18), IF_GETHEIGHT(int18), 0), int18);
                            IF_CALLONRESIZE(int18);
                        };
                    } else if ((struct_getparam(int17, 3521) == 1)) {
                        script8361(int16);
                    };
                } else {
                    switch (int16) {
                        case 1042:
                        case 1043:
                        case 1044: {
                            int9 = 0;
                            break;
                        }
                    };
                    if ((int9 == 1)) {
                        IF_SETHIDE(false, int18);
                    } else {
                        IF_SETHIDE(true, int18);
                    };
                };
                if ((struct_getparam(int17, 3533) == 1)) {
                    script8393(int16, 0);
                };
            };
        };
        int15 = (int15 - 1);
    };
    script20740();
    if ((script8785() == 1)) {
        varbitclient_19931 = 3;
        varbitclient_19932 = 1;
        varbitclient_19933 = 0;
        script8753();
    } else {
        varbitclient_19931 = 3;
        varbitclient_19932 = 1;
        varbitclient_19933 = 3;
        script13875();
    };
    return;
}