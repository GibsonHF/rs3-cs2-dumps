//
function script21544(): void {
    var int2 = 21364;
    var int3 = -1;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = (2900 + ((int0 - 1) * 3));
    var int9 = (3000 + int0);
    var int10 = (3560 + int0);
    var string0 = "";
    if ((int0 > 18)) {
        int8 = (3600 + ((int0 - 19) * 3));
        int9 = (3650 + (int0 - 18));
        int10 = (3660 + (int0 - 18));
    };
    switch (int1) {
        case 0: {
            int2 = 21366;
            break;
        }
        case 1: {
            int2 = 21365;
            break;
        }
    };
    if ((varbitplayer_22875 == 1)) {
        switch (int2) {
            case 21364: {
                int2 = 40039;
                break;
            }
            case 21366: {
                int2 = 40041;
                break;
            }
            case 21365: {
                int2 = 40040;
                break;
            }
        };
    };
    while ((int4 < 3)) {
        switch (int4) {
            case 0: {
                int3 = struct_getparam(int2, 3801);
                break;
            }
            case 1: {
                int3 = struct_getparam(int2, 3802);
                break;
            }
            case 2: {
                int3 = struct_getparam(int2, 3803);
                break;
            }
        };
        if ((CC_FIND(comp(365, 20), (int8 + int4)) == 1)) {  // settings:set_value
            CC_SETGRAPHIC(int3);
        };
        int4 = (int4 + 1);
    };
    if ((int1 != 1)) {
        stack(int0);
        script21543();
        int7 = [];
        [int5, int6] = script8825(5, int7);
        string0 = script8213(int5, int6, 0, 0);
        if ((int5 <= 0)) {
            string0 = "Unassigned";
        };
    };
    if ((CC_FIND(comp(365, 20), int9) == 1)) {  // settings:set_value
        CC_SETTEXT(string0);
        if ((int1 == 1)) {
            CC_SETONMOUSEOVER(callback());
        } else {
            stack(21542);
            stack(int0);
            stack(0);
            CC_SETONMOUSEOVER("ii");
        };
        if ((int1 == 1)) {
            stack(21542);
            stack(int0);
            stack(1);
            CC_SETONMOUSELEAVE("ii");
        } else {
            stack(21542);
            stack(int0);
            stack(6);
            CC_SETONMOUSELEAVE("ii");
        };
    };
    if ((CC_FIND(comp(365, 20), int10) == 1)) {  // settings:set_value
        if ((int1 == 0)) {
            if ((int5 > 0)) {
                CC_SETHIDE(false);
            } else {
                CC_SETHIDE(true);
            };
        } else {
            CC_SETHIDE(true);
        };
    };
    return;
}