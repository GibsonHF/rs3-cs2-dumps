//
function script8790(int0: number, int1: number, string0: string): number {
    var int0 = struct_getparam(script10405(29), 3503);
    if ((int0 == comp(-1, 65535))) {
        return;
    };
    IF_SETPOSITION(5, 87, 0, 0, int0);
    if (((IF_GETWIDTH(int0) != 300) || (IF_GETHEIGHT(int0) != 251))) {
        IF_SETSIZE(300, 251, 0, 0, int0);
        script8390(29);
    };
    return;
}