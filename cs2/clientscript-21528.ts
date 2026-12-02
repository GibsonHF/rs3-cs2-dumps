//
function script21528(): void {
    var int4 = 0;
    var int5 = 0;
    var int6 = IF_GETSCROLLWIDTH(int1);
    var int7 = IF_GETSCROLLHEIGHT(int1);
    if ((int6 > 0)) {
        int4 = MAX(0, MIN(int6, (IF_GETSCROLLX(int1) + (int2 * -1))));
    };
    if ((int7 > 0)) {
        int5 = MAX(0, MIN(int7, (IF_GETSCROLLY(int1) + (int3 * -1))));
    };
    IF_SETSCROLLPOS(int4, int5, int1);
    stack(int0);
    stack(int1);
    script21526();
    return;
}