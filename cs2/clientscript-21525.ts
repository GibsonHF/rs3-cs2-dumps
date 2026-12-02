//
function script21525(): void {
    var int6 = script8403(int1);
    var int7 = script8404(int1);
    var int8 = int2;
    var int9 = int3;
    if ((IF_GETSCROLLWIDTH(int1) > 0)) {
        if ((int6 < int4)) {
            int8 = MIN(IF_GETSCROLLWIDTH(int1), (int2 + (int4 - int6)));
        } else if ((int6 > int4)) {
            int8 = MAX(0, (int2 - (int6 - int4)));
        };
    };
    if ((IF_GETSCROLLHEIGHT(int1) > 0)) {
        if ((int7 < int5)) {
            int9 = MIN(IF_GETSCROLLHEIGHT(int1), (int3 + (int5 - int7)));
        } else if ((int7 > int5)) {
            int9 = MAX(0, (int3 - (int7 - int5)));
        };
    };
    IF_SETSCROLLPOS(int8, int9, int1);
    stack(int0);
    stack(int1);
    script21526();
    return;
}