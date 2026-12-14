//
function script8144(): void {
    var int0 = comp(1431, 1);  // toplevel_v2_ribbon:ribbon_root
    var int1 = 93782021;
    var int2 = 93782016;
    var int3 = 93782025;
    var int4 = IF_GETWIDTH(int0);
    if ((int4 == 0)) {
        return;
    };
    var int5 = IF_GETHEIGHT(int0);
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
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 0;
    var int22 = 32;
    var int23 = 32;
    script21726();
    var int24 = [];
    var int25 = 0;
    var int26 = 0;
    var int27 = 0;
    var int28 = 32;
    var int29 = 0;
    var int30 = 0;
    script13852(int4, int5);
    var int31 = IF_GETWIDTH(int1);
    var int32 = IF_GETHEIGHT(int1);
    var int33 = script6431();
    if ((((int24 == 1) && (MIN(int4, int5) >= (int23 * 2))) && ((int32 / int23) == 2))) {
        int17 = script2387(varbitclient_42113);
        if ((varbitplayer_27169 == 1)) {
            script21108();
            int17 = [];
        };
        if (((varbitplayer_27169 == 1) || (varbitclient_42113 == 0))) {
            if (((int4 < int5) || ((int31 / int22) < (int17 + 1)))) {
                int25 = 1;
                int28 = MAX(32, MIN(48, MIN(int4, int5)));
                if ((int4 >= int5)) {
                    if ((varbitplayer_27169 == 0)) {
                        stack(MAX(1, (int31 / int22)));
                        stack(MAX(1, (int32 / int23)));
                        stack(int17);
                        script21731();
                        [int15, int16] = [];
                        int26 = (MAX(0, ((int31 - (int22 * int15)) / int15)) / 2);
                    };
                    int31 = MAX(0, ((int31 - int28) - (int26 * 2)));
                    int29 = int28;
                    int27 = (int27 + ((int32 - (int23 * 2)) / 2));
                } else {
                    int32 = MAX(0, (int32 - (int23 * 2)));
                    int30 = (int23 * 2);
                };
            };
        };
    };
    if ((varbitplayer_27169 == 0)) {
        if ((int33 == 0)) {
            if ((varbitplayer_22875 == 1)) {
                int22 = 32;
                int23 = 32;
                int20 = 4;
                int21 = 7;
            };
            int15 = MAX(1, (int31 / int22));
            int16 = MAX(1, (int32 / int23));
            int13 = (MODULO(int31, int22) / int15);
            int14 = (MODULO(int32, int23) / int16);
            int7 = (int15 * int16);
            int6 = int7;
            int9 = script2387(varbitclient_42113);
            if (((int24 == 1) && (int25 == 0))) {
                int9 = (int9 + 1);
            };
            if ((int9 < int7)) {
                stack(int15);
                stack(int16);
                stack(int9);
                script21731();
                [int15, int16] = [];
                int13 = ((int31 - (int22 * int15)) / int15);
                int14 = ((int32 - (int23 * int16)) / int16);
                int7 = int9;
            };
            int18 = (int13 / 2);
            int19 = (int14 / 2);
            if ((((int16 == 1) && (int25 == 0)) && (int18 < 4))) {
                int17 = MIN((int13 / 2), MAX(0, ((int31 - 4) - int22)));
                int15 = MAX(1, MIN(int15, (((int31 - 4) - int17) / int22)));
                int7 = MIN(int7, int15);
                int6 = MIN(int6, int15);
                int13 = MAX(0, ((((int31 - 4) - int17) - (int15 * int22)) / MAX(1, (int15 - 1))));
                int18 = 4;
            };
        } else if ((int33 == 1)) {
            int7 = script2387(0);
            int22 = 50;
            int23 = 50;
            int20 = 0;
            int21 = 0;
        } else if ((script15532(0) == 1)) {
            script21747();
            int7 = [];
            int9 = int7;
            int22 = 32;
            int23 = 32;
            int20 = 4;
            int21 = 7;
            int15 = 1;
            script21745();
            if ((BRANCH_EQUALS(1) && (int7 > 1))) {
                int15 = 2;
            };
            int16 = MAX(1, ((int7 / int15) + MIN(1, MODULO(int7, int15))));
            int13 = MAX(0, ((int31 - (int16 * int22)) / (int16 + 1)));
            int14 = MAX(0, ((int32 - (int15 * int23)) / (int15 + 1)));
            int18 = int13;
            int19 = int14;
        } else {
            script21108();
            int7 = [];
            int22 = 32;
            int23 = 32;
            int20 = 4;
            int21 = 7;
        };
    } else if ((int33 == 1)) {
        int7 = script2387(0);
        int22 = 50;
        int23 = 50;
        int20 = 0;
        int21 = 0;
    } else if ((script15532(0) == 1)) {
        script21747();
        int7 = [];
        int9 = int7;
        int22 = 32;
        int23 = 32;
        int20 = 4;
        int21 = 7;
        int15 = 1;
        script21745();
        if ((BRANCH_EQUALS(1) && (int7 > 1))) {
            int15 = 2;
        };
        int16 = MAX(1, ((int7 / int15) + MIN(1, MODULO(int7, int15))));
        int13 = MAX(0, ((int31 - (int16 * int22)) / (int16 + 1)));
        int14 = MAX(0, ((int32 - (int15 * int23)) / (int15 + 1)));
        int18 = int13;
        int19 = int14;
    } else {
        script21108();
        int7 = [];
        int22 = 32;
        int23 = 32;
        int20 = 4;
        int21 = 7;
    };
    if ((int25 == 1)) {
        if ((int4 >= int5)) {
            if ((varbitplayer_27169 == 0)) {
                int13 = MAX(0, ((int31 - (int22 * int15)) / int15));
                int31 = (int31 - int13);
                int29 = ((int26 + int28) + int13);
                int18 = 0;
            } else {
                int26 = int18;
            };
        } else {
            int26 = int18;
        };
    } else {
        int26 = int18;
    };
    if (((int24 == 1) && (int25 == 0))) {
        int27 = int19;
        if (((int4 >= int5) && (int32 < (int23 * 2)))) {
            int27 = ((int32 - int23) / 2);
        };
        int18 = (int18 + (int13 + int22));
        if (((int18 + int22) > int31)) {
            int18 = (int13 / 2);
            int19 = (int19 + (int14 + int23));
        };
        if ((varbitplayer_27169 == 0)) {
            int7 = MAX(0, (int7 - 1));
            int6 = MAX(0, (int6 - 1));
            int9 = MAX(0, (int9 - 1));
        };
    };
    if (((PLAYERMEMBER() == 0) && (int9 < script2385(135, 1)))) {
        script2393(135, int9);
    };
    script13846(int2, int3, 13319);
    if ((int24 == 1)) {
        if ((int25 == 1)) {
            stack(int26);
            stack(int19);
            stack(int28);
            stack(((int23 * 2) + int14));
            script21728();
        } else {
            stack(int26);
            stack(int27);
            stack(int22);
            stack(int23);
            script21728();
        };
    };
    if ((int33 == 1)) {
        int19 = 0;
    };
    while ((int10 < int7)) {
        int11 = script2384(int10, varbitclient_42113);
        if ((int33 == 1)) {
            if ((script13856(int11) == 0)) {
                int20 = 0;
                int21 = 0;
            } else {
                int20 = 6;
                int21 = 15;
            };
        } else if ((varbitplayer_22875 != 1)) {
            int20 = 4;
            int21 = 4;
        };
        if ((enum_hasoutput(0, 13319 as cs2enum, int11) == 1)) {
            int12 = enum_getreverseindex(0, 0, 13319 as cs2enum, int11, 0);
            if (((CC_FIND(int2, int12) == 1) && (CC_FIND[1](int3, int12) == 1))) {
                CC_SETPOSITION((int18 + int29), (int19 + int30), 0, 0);
                CC_SETHIDE(false);
                CC_SETPOSITION[1](((int18 + int29) + int20), ((int19 + int30) + int21), 0, 0);
                CC_SETHIDE[1](false);
                if ((int33 == 0)) {
                    int18 = (int18 + (int13 + int22));
                    if (((int18 + int22) > int31)) {
                        int18 = (int13 / 2);
                        if ((((int25 == 1) && (int4 >= int5)) && (varbitplayer_27169 == 0))) {
                            int18 = 0;
                        };
                        int19 = (int19 + (int14 + int23));
                    };
                } else {
                    int19 = (int19 + (int23 + 3));
                };
            };
        } else {
            script2393(int11, -1);
        };
        int10 = (int10 + 1);
    };
    IF_SETPARAM_INT(6837, int7, int0);
    IF_SETPARAM_INT(6838, int6, int0);
    script8145();
    script17044(93782026);
    script15783();
    return;
}