//
function script21359(): void {
    stack(int0);
    script19644();
    var int8 = [];
    var int9 = script6428(int5, 2);
    if ((int1 == 0)) {
        stack(int8);
        stack(int9);
        stack(int2);
        stack(int3);
        script21358();
        return;
    };
    var int10 = -1;
    script10092(int0);
    var string0 = [];
    var int11 = -1;
    var int12 = dbrow_getfield(int0, 1613984, 0);
    var int13 = dbrow_getfield(int0, 1614144, 0);
    var int14 = dbrow_getfield(int0, 1614160, 0);
    var int15 = dbrow_getfield(int0, 1614192, 0);
    var int16 = dbrow_getfield(int0, 1614096, 0);
    var int17 = dbrow_getfield(int0, 1614112, 0);
    stack(int0);
    script21331();
    var int18 = [];
    stack(int0);
    script19650();
    var int19 = [];
    var int20 = 24;
    var int21 = 1639;
    var int22 = 0;
    var int23 = 0;
    stack(int0);
    script19645();
    var int24 = [];
    var int25 = CC_GETPARENTLAYER();
    if ((int12 != -1)) {
        int23 = 16;
    };
    if ((int6 == 1)) {
        int22 = MAX(1, ((SCALE(int7, 100, 90) - 8) - int23));
        int20 = script12377((script20478(string0, int22, 2101, 0) + (4 * 2)), 24, 48);
        if ((int20 > 24)) {
            int21 = 0;
        };
    };
    script15937(int3, 6, 0, 0, 1, 1, 13108, 13108, 2, 2);
    CC_SETNOCLICKTHROUGH(true);
    CC_GETDYNAMICLAYER();
    script7918(int3, 9, 0, 0, 1, 1, 13108, 13108, 2, 2, -1);
    script7918(int3, 10, 0, 0, 1, 1, 13108, 13108, 2, 2, -1);
    script7918(int3, 7, 0, 0, 1, 1, 13108, 13108, 2, 2, -1);
    stack(int3);
    stack(int1);
    stack(int0);
    stack(int4);
    stack(int5);
    script21375();
    var string1 = "Complete earlier steps in your Journey to unlock this step.";
    if ((int9 == 1)) {
        if ((int18 == 1)) {
            CC_SETOPBASE(`<col=F8D56B>${string0}`);
        } else {
            CC_SETOPBASE(`<col=B8D1D1>${string0}`);
        };
        CC_SETOP(1, "Select");
        stack(21371);
        stack(-2147483645);
        stack(int3);
        stack(int0);
        CC_SETONOP("iii");
        stack(21364);
        stack(-2147483645);
        stack(-2147483643);
        stack(int0);
        CC_SETONMOUSEREPEAT("iii");
    } else {
        CC_SETOP(1, "Select step (locked)");
        CC_SETONOP(callback(script15194, string1, -2147483645));
    };
    script7918(int3, 8, 0, 0, 1, 1, 5735, 5735, 2, 2, -1);
    stack(int0);
    stack(int5);
    stack(int8);
    stack(int7);
    script21323();
    if ((int9 == 1)) {
        if ((int19 == 1)) {
            script7918(int3, 20, 2458, 3277, 3, 3, 4096, 4096, 2, 2, 520);
            script7918(int3, 21, 3277, 4096, 3, 3, 2458, 2458, 2, 2, 29401);
        };
        if ((int18 == 1)) {
            if (((PLAYERMEMBER() == 0) || (varclient_6689 == 0))) {
                script7918(int3, 22, 2458, 3277, 5, 3, 4096, 4096, 2, 2, 520);
                script7918(int3, 23, 3277, 4096, 5, 3, 2458, 2458, 2, 2, 21354);
            };
        };
    };
    var int26 = 0;
    if ((int24 != -1)) {
        if ((int6 == 1)) {
            CC_GETDYNAMICLAYER();
            CC_GETDYNAMICLAYER();
        };
        script17601(int3, 11, 0, int21, 1, 5, 15565, int20, 2, 0, 21326, "");
        if ((int24 != -1)) {
            if ((int9 == 0)) {
                CC_SETHIDE(true);
            } else if ((int24 == -1)) {
                if ((int6 == 0)) {
                    if (((int5 == 3) || (varbitclient_14908 <= 120))) {
                        CC_SETHIDE(true);
                    } else {
                        int26 = 1;
                    };
                } else {
                    int26 = 1;
                };
            } else {
                int26 = 1;
            };
        } else if ((int24 == -1)) {
            if ((int6 == 0)) {
                if (((int5 == 3) || (varbitclient_14908 <= 120))) {
                    CC_SETHIDE(true);
                } else {
                    int26 = 1;
                };
            } else {
                int26 = 1;
            };
        } else {
            int26 = 1;
        };
        if ((int12 != -1)) {
            script7918(int3, 12, 0, 0, 0, 1, 16, 16, 0, 0, 4376);
        };
        script10485(int3, 13, int23, 0, 0, 1, int23, 0, 1, 1, 2101, string0);
        if ((int9 == 0)) {
            CC_SETHIDE(true);
        };
        CC_SETTEXTALIGN(1, 1, 0);
        if ((int6 == 1)) {
            CC_SETMAXLINES(3);
        } else {
            CC_SETMAXLINES(1);
        };
        if ((int24 != -1)) {
            script10485(int3, 14, 0, 0, 1, 2, 0, 20, 1, 0, 2101, "");
            CC_SETTEXTALIGN(1, 1, 0);
            CC_SETMAXLINES(1);
        };
        CC_GETDYNAMICLAYER();
        CC_GETDYNAMICLAYER();
    } else if (((int13 == -1) && (int15 <= 0))) {
        if ((int6 == 1)) {
            CC_GETDYNAMICLAYER();
            CC_GETDYNAMICLAYER();
        };
        script17601(int3, 11, 0, int21, 1, 5, 15565, int20, 2, 0, 21326, "");
        if ((int24 != -1)) {
            if ((int9 == 0)) {
                CC_SETHIDE(true);
            } else if ((int24 == -1)) {
                if ((int6 == 0)) {
                    if (((int5 == 3) || (varbitclient_14908 <= 120))) {
                        CC_SETHIDE(true);
                    } else {
                        int26 = 1;
                    };
                } else {
                    int26 = 1;
                };
            } else {
                int26 = 1;
            };
        } else if ((int24 == -1)) {
            if ((int6 == 0)) {
                if (((int5 == 3) || (varbitclient_14908 <= 120))) {
                    CC_SETHIDE(true);
                } else {
                    int26 = 1;
                };
            } else {
                int26 = 1;
            };
        } else {
            int26 = 1;
        };
        if ((int12 != -1)) {
            script7918(int3, 12, 0, 0, 0, 1, 16, 16, 0, 0, 4376);
        };
        script10485(int3, 13, int23, 0, 0, 1, int23, 0, 1, 1, 2101, string0);
        if ((int9 == 0)) {
            CC_SETHIDE(true);
        };
        CC_SETTEXTALIGN(1, 1, 0);
        if ((int6 == 1)) {
            CC_SETMAXLINES(3);
        } else {
            CC_SETMAXLINES(1);
        };
        if ((int24 != -1)) {
            script10485(int3, 14, 0, 0, 1, 2, 0, 20, 1, 0, 2101, "");
            CC_SETTEXTALIGN(1, 1, 0);
            CC_SETMAXLINES(1);
        };
        CC_GETDYNAMICLAYER();
        CC_GETDYNAMICLAYER();
    };
    if ((int24 != -1)) {
        stack(int25);
        stack(int3);
        stack(int0);
        stack(int24);
        stack(int7);
        stack(int6);
        script21360();
        return;
    };
    if ((int9 == 1)) {
        if ((int13 != -1)) {
            script7918(int3, 15, 0, 4916, 4, 4, 5735, 5735, 2, 2, 520);
            script20481(int3, 16, 0, 4916, 4, 4, 3277, 3277, 2, 2, -1, inttostring(int14, 10), 16777215, 1, 1);
            script16926(16357, 1, 16, 11);
        } else if ((int15 > 0)) {
            script7918(int3, 15, 0, 4916, 4, 4, 5735, 5735, 2, 2, 520);
            script20481(int3, 16, 0, 4916, 4, 4, 4096, 3277, 2, 2, -1, inttostring(int15, 10), 16777215, 1, 1);
            script16926(16357, 1, 16, 11);
        } else if ((int12 != -1)) {
            script7918(int3, 15, 0, 4916, 4, 4, 5735, 5735, 2, 2, 520);
            CC_SETHIDE(int26);
            script7918(int3, 16, 0, 4916, 4, 4, 4096, 4096, 2, 2, 34771);
            CC_SETHIDE(int26);
        } else if (((int16 > 1) && (int17 == 1))) {
            script7918(int3, 15, 0, 4916, 4, 4, 5735, 5735, 2, 2, 520);
            script20481(int3, 16, 0, 4916, 4, 4, 3277, 3277, 2, 2, -1, script11601(int16, 1), 16777215, 1, 1);
            script16926(16357, 1, 16, 11);
        };
    };
    return;
}