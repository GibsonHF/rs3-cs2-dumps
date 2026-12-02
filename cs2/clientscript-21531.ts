//
function script21531(): void {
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
    return;
}