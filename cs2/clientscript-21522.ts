//
function script21522(): void {
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = IF_GETWIDTH(int1);
    var int12 = IF_GETHEIGHT(int1);
    if (((int2 <= int12) && (int3 <= int11))) {
        IF_SETSCROLLSIZE(0, 0, int1);
        IF_SETSCROLLPOS(0, 0, int1);
        IF_SETONCLICK(callback(), int1);
        IF_SETONVERTICALSWIPE(callback(), int1);
        IF_SETONHORIZONTALSWIPE(callback(), int1);
        CC_DELETEALL(int0);
        return;
    };
    if ((int2 > int12)) {
        int8 = int2;
    };
    if ((int3 > int11)) {
        int7 = int3;
    };
    var int13 = IF_GETSCROLLWIDTH(int1);
    var int14 = IF_GETSCROLLHEIGHT(int1);
    var int15 = IF_GETSCROLLX(int1);
    var int16 = IF_GETSCROLLY(int1);
    IF_SETSCROLLSIZE(int7, int8, int1);
    switch (int6) {
        case 1: {
            if ((int4 == comp(-1, 65535))) {
                var int4 = int1;
            };
            if ((int5 == -1)) {
                if (((IF_FIND(int4) == 1) || (CC_FIND(int4, int5) == 1))) {
                    if ((int7 > 0)) {
                        int9 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (int11 / 2));
                    };
                    if ((int8 > 0)) {
                        int10 = ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (int12 / 2));
                    };
                    IF_SETSCROLLPOS(int9, int10, int1);
                };
            } else if ((CC_FIND(int4, int5) == 1)) {
                if ((int7 > 0)) {
                    int9 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (int11 / 2));
                };
                if ((int8 > 0)) {
                    int10 = ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (int12 / 2));
                };
                IF_SETSCROLLPOS(int9, int10, int1);
            };
            break;
        }
        case 2: {
            if ((int13 > int7)) {
                int9 = MAX(0, (int15 - ((int13 - int7) / 2)));
            } else if ((int13 < int7)) {
                int9 = MIN(int7, (int15 + ((int7 - int13) / 2)));
            } else {
                int9 = int15;
            };
            if ((int14 > int8)) {
                int10 = MAX(0, (int16 - ((int14 - int8) / 2)));
            } else if ((int14 < int8)) {
                int10 = MIN(int8, (int16 + ((int7 - int13) / 2)));
            } else {
                int10 = int16;
            };
            IF_SETSCROLLPOS(int9, int10, int1);
            break;
        }
    };
    if ((CC_FIND(int0, 100) == 0)) {
        script2994(int0, 100, 0, 0, 0, 0, 0, 64, 1, 0, 16979);
        CC_SETTILING(true);
        CC_SETVFLIP(true);
        CC_SETHIDE(true);
        script2994(int0, 101, 0, 0, 0, 2, 0, 64, 1, 0, 16979);
        CC_SETTILING(true);
        CC_SETHIDE(true);
        script2994(int0, 102, 0, 0, 0, 0, 64, 0, 0, 1, 17036);
        CC_SETTILING(true);
        CC_SETHIDE(true);
        script2994(int0, 103, 0, 0, 2, 0, 64, 0, 0, 1, 17035);
        CC_SETTILING(true);
        CC_SETHIDE(true);
    };
    if ((script13749() == 0)) {
        stack(21523);
        stack(int0);
        stack(int1);
        IF_SETONCLICK("ii", int1);
    } else {
        stack(int0);
        stack(int1);
        script21527();
    };
    stack(int0);
    stack(int1);
    script21526();
    return;
}