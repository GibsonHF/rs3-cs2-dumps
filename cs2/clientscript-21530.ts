//
function script21530(): void {
    if ((int2 <= IF_GETHEIGHT(int1))) {
        IF_SETSCROLLSIZE(0, 0, int1);
        IF_SETSCROLLPOS(0, 0, int1);
        IF_SETONVERTICALSWIPE(callback(), int0);
        IF_SETONSCROLLWHEEL(callback(), int0);
        CC_DELETEALL(int0);
        return;
    };
    IF_SETSCROLLSIZE(0, int2, int1);
    if ((int5 == 1)) {
        if ((int3 == comp(-1, 65535))) {
            var int3 = int1;
        };
        if ((int4 == -1)) {
            if (((IF_FIND(int3) == 1) || (CC_FIND(int3, int4) == 1))) {
                IF_SETSCROLLPOS(0, ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (IF_GETHEIGHT(int1) / 2)), int1);
            };
        } else if ((CC_FIND(int3, int4) == 1)) {
            IF_SETSCROLLPOS(0, ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (IF_GETHEIGHT(int1) / 2)), int1);
        };
    };
    script2994(int0, 100, 0, 0, 0, 0, 0, 64, 1, 0, 16979);
    CC_SETTILING(true);
    CC_SETVFLIP(true);
    CC_SETHIDE(true);
    script2994(int0, 101, 0, 0, 0, 2, 0, 64, 1, 0, 16979);
    CC_SETTILING(true);
    CC_SETHIDE(true);
    stack(21533);
    stack(int0);
    stack(int1);
    stack(-2147483646);
    IF_SETONSCROLLWHEEL("iii", int0);
    stack(int0);
    stack(int1);
    script21763();
    stack(int0);
    stack(int1);
    script21531();
    return;
}