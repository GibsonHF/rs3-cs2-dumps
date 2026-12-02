//
function script21526(): void {
    if ((CC_FIND(int0, 100) == 1)) {
        if ((IF_GETSCROLLY(int1) > 0)) {
            CC_SETHIDE(false);
        } else {
            CC_SETHIDE(true);
        };
    };
    var int2 = (IF_GETSCROLLHEIGHT(int1) - IF_GETHEIGHT(int1));
    if ((CC_FIND(int0, 101) == 1)) {
        if ((IF_GETSCROLLY(int1) < int2)) {
            CC_SETHIDE(false);
        } else {
            CC_SETHIDE(true);
        };
    };
    if ((CC_FIND(int0, 102) == 1)) {
        if ((IF_GETSCROLLX(int1) > 0)) {
            CC_SETHIDE(false);
        } else {
            CC_SETHIDE(true);
        };
    };
    int2 = (IF_GETSCROLLWIDTH(int1) - IF_GETWIDTH(int1));
    if ((CC_FIND(int0, 103) == 1)) {
        if ((IF_GETSCROLLX(int1) < int2)) {
            CC_SETHIDE(false);
        } else {
            CC_SETHIDE(true);
        };
    };
    return;
}