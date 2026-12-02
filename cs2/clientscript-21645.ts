//
function script21645(): void {
    var int4 = IF_GETWIDTH(int1);
    if ((int3 == -1)) {
        var int3 = 4;
    };
    var int5 = STRINGWIDTH(IF_GETTEXT(int2), IF_GETFONTMETRICS(int2));
    IF_SETSIZE(int5, IF_GETHEIGHT(int2), 0, 0, int2);
    IF_SETPOSITION((int4 + int3), IF_GETY(int2), 0, 0, int2);
    IF_SETSIZE(((int4 + int3) + int5), IF_GETHEIGHT(int0), 0, 0, int0);
    return;
}