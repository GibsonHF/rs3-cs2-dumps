//
function script8288(int0: number): void {
    if ((script8293(int0, -1) == 1)) {
        return;
    };
    var int1 = script13415(int0);
    if ((int1 == -1)) {
        return;
    };
    var int2 = 2;
    var int3 = script8292(int0, -1);
    var int4 = struct_getparam(21299, 3503);
    var int5 = 0;
    if ((((int0 == 18) && (int4 != comp(-1, 65535))) && (IF_GETHIDE(int4) == false))) {
        int5 = 1;
    };
    var int6 = struct_getparam(int1, 9558);
    var int7 = 21301;
    var int8 = 1001;
    if ((int6 == true)) {
        int2 = 8;
        int7 = 53986;
        int8 = 1056;
    };
    var int9 = script8418(int7, 0);
    if ((int9 == -1)) {
        return;
    };
    var int10 = struct_getparam(int7, 3503);
    if ((int10 == comp(-1, 65535))) {
        return;
    };
    var int11 = struct_getparam(int7, 3506);
    if ((int11 == comp(-1, 65535))) {
        return;
    };
    var int12 = struct_getparam(int7, 6320);
    var int13 = struct_getparam(int7, 6321);
    var int14 = struct_getparam(int7, 3505);
    if ((int14 == comp(-1, 65535))) {
        return;
    };
    var int15 = struct_getparam(int7, 3508);
    var int16 = struct_getparam(int9, 3550);
    var int17 = struct_getparam(int9, 3551);
    var int18 = struct_getparam(int9, 3547);
    var int19 = struct_getparam(int9, 3549);
    var int20 = 13;
    var int21 = 32;
    var int22 = 387;
    var int23 = 110;
    var int24 = script441(varbitplayer_18994);
    var int25 = 1;
    stack(int9);
    script21761();
    var int26 = [];
    var int27 = 450;
    var int28 = -1;
    stack(int1);
    script21762();
    if (BRANCH_LESS_THAN(2)) {
        int25 = 0;
        int27 = (int27 + int26);
    };
    if ((((varbitplayer_33661 == 1) && (int0 == 4)) && (int24 == 6))) {
        int28 = script14441();
    };
    if ((varbitplayer_60053 == 1)) {
        script20393(1, int2);
    };
    switch (int0) {
        case 3: {
            switch (int24) {
                case 3: {
                    IF_TRIGGEROP(comp(1477, 24), -1, 1);  // toplevel_v2:intern_notes_holder
                    break;
                }
                case 1: {
                    if ((int3 == 0)) {
                        varclient_8562 = 0;
                        varclient_8563 = CLIENTCLOCK();
                    };
                    break;
                }
                case 2: {
                    if ((int3 == 0)) {
                        varclient_8562 = 0;
                        varclient_8563 = CLIENTCLOCK();
                    };
                    break;
                }
            };
            break;
        }
        case 4: {
            if ((int24 == 6)) {
                IF_TRIGGEROP(comp(1477, 25), -1, 1);  // toplevel_v2:intern_notes_daily_challenge
            } else if (((varbitplayer_52957 > 0) && (script14441() == -1))) {
                IF_TRIGGEROP(comp(1477, 25), -1, 1);  // toplevel_v2:intern_notes_daily_challenge
            };
            break;
        }
        case 13: {
            if ((int3 == 0)) {
                stack(int24);
                script21258();
            };
            break;
        }
    };
    var int29 = struct_getparam(int1, 6318);
    if (((varbitplayer_22875 == 2) || (varbitplayer_38842 == 1))) {
        script10396(int0, int28);
        if ((int6 == 0)) {
            IF_SETSIZE(742, int27, 0, 0, int14);
        } else {
            IF_SETSIZE(58, int27, 1, 0, int14);
            if ((CC_FIND(int11, 13) == 1)) {
                CC_SETSIZE(0, 32, 1, 0);
            };
        };
        if ((int25 == 1)) {
            IF_SETPOSITION(0, 70, 1, 0, int14);
        } else {
            IF_SETPOSITION(0, (70 - int26), 1, 0, int14);
        };
        IF_SETPOSITION(struct_getparam(int9, 3583), 22, 0, 0, struct_getparam(int7, 3509));
        if ((IF_FIND(int12) == 1)) {
            CC_SETHIDE(true);
        };
        if (((int13 != -1) && (IF_FIND(int13) == 1))) {
            CC_SETPOSITION(8, -44, 2, 0);
            CC_SETSIZE((((int22 * 2) - 8) - 8), int23, 0, 0);
            if (((int29 == -1) || (IF_HASSUBOVERLAY(int13, int29) == 0))) {
                CC_SETHIDE(true);
            };
        };
        script20393(1, int2);
    } else {
        if ((int6 == 1)) {
            IF_SETSIZE(58, 126, 1, 1, int14);
        } else {
            IF_SETSIZE(742, int27, 0, 0, int14);
        };
        IF_SETPOSITION(0, 10, 1, 2, int14);
        IF_SETPOSITION((struct_getparam(int9, 3583) - 2), 66, 0, 0, struct_getparam(int7, 3509));
        IF_SETPOSITION(0, 66, 0, 0, int15);
        if ((int25 == 1)) {
            IF_SETSIZE(40, 102, 1, 1, struct_getparam(int7, 3504));
        } else {
            IF_SETSIZE(40, 66, 1, 1, struct_getparam(int7, 3504));
        };
        IF_SETPOSITION(0, 4, 1, 2, struct_getparam(int7, 3504));
        script8289(int0, int28);
        if (((int12 != -1) && (IF_FIND(int12) == 1))) {
            CC_SETPOSITION(0, 66, 0, 0);
            if ((int25 == 1)) {
                CC_SETSIZE(0, 38, 1, 0);
            } else {
                CC_SETSIZE(0, 0, 1, 0);
            };
            CC_SETHIDE(false);
            if ((CC_FIND(int12, 0) == 1)) {
                CC_SETPOSITION(0, 0, 1, 0);
                CC_SETSIZE(44, 0, 1, 1);
                CC_SETGRAPHIC(35507 as graphic);
                CC_SETTILING(true);
            };
            if ((CC_FIND(int12, 1) == 1)) {
                CC_SETPOSITION(0, 0, 0, 0);
                CC_SETSIZE(32, 0, 0, 1);
                CC_SETGRAPHIC(23859 as graphic);
                CC_SETTILING(true);
            };
            if ((CC_FIND(int12, 2) == 1)) {
                CC_SETPOSITION(0, 0, 2, 0);
                CC_SETSIZE(32, 0, 0, 1);
                CC_SETGRAPHIC(23859 as graphic);
                CC_SETHFLIP(true);
                CC_SETTILING(true);
            };
            if (((int13 != -1) && (IF_FIND(int13) == 1))) {
                CC_SETPOSITION(20, 0, 2, 0);
                CC_SETSIZE((((int22 * 2) - 8) - 8), int23, 0, 0);
                if (((int29 == -1) || (IF_HASSUBOVERLAY(int13, int29) == 0))) {
                    CC_SETHIDE(true);
                } else {
                    CC_SETHIDE(false);
                };
            };
        };
        if ((CC_FIND(int11, 0) == 1)) {
            CC_SETHIDE(true);
        };
    };
    if ((int25 == 1)) {
        IF_SETHIDE(false, struct_getparam(int7, 3509));
        IF_SETHIDE(false, struct_getparam(int7, 3508));
    } else {
        script8378(1, int8);
    };
    IF_SETHIDE(false, struct_getparam(int7, 3504));
    IF_SETHIDE(false, int11);
    if ((int0 == 100)) {
        script8184(struct_getparam(int7, 3509), 0);
    } else {
        script8184(struct_getparam(int7, 3509), 1);
    };
    script8186(struct_getparam(int7, 3509));
    if ((((varbitplayer_38842 == 0) && (varbitplayer_22875 != 2)) && (int25 == 1))) {
        if ((CC_FIND(int11, 6) == 1)) {
            CC_SETSIZE(int16, ((int19 + IF_GETY(struct_getparam(int7, 3508))) + IF_GETHEIGHT(struct_getparam(int7, 3508))), 0, 1);
            CC_SETPOSITION(0, int19, 0, 2);
        };
        if ((CC_FIND(int11, 7) == 1)) {
            CC_SETSIZE(int17, ((int19 + IF_GETY(struct_getparam(int7, 3508))) + IF_GETHEIGHT(struct_getparam(int7, 3508))), 0, 1);
            CC_SETPOSITION(0, int19, 2, 2);
        };
    };
    if ((int3 == 0)) {
        if ((int6 == 1)) {
            script8311(1056);
        } else {
            script8311(1001);
        };
        script6739(9);
    };
    stack(int6);
    script21758();
    if ((varclient_4241 == -1)) {
        script189(varclient_4241, varclient_4242);
        varclient_4241 = varbitplayer_18994;
        varclient_4242 = int24;
    } else if ((script8292(varclient_4241, varclient_4242) == 0)) {
        if (((varclient_4241 != int0) || (varclient_4242 != int24))) {
            script189(varclient_4241, varclient_4242);
            varclient_4241 = varbitplayer_18994;
            varclient_4242 = int24;
        };
    };
    if ((int5 == 1)) {
        IF_SETHIDE(false, int4);
    };
    return;
}