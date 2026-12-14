//
function script8365(int0: number, int1: number): void {
    var int2 = script10405(int1);
    var int3 = struct_getparam(int2, 3503);
    var int4 = script10405(int0);
    var int5 = struct_getparam(int4, 3503);
    var int6 = -1;
    stack(int1);
    script21716();
    var int7 = [];
    var int8 = 0;
    if (((int3 == -1) || (int5 == -1))) {
        return;
    };
    if ((IF_FIND(int5) == 1)) {
        CC_SETHIDE(true);
        script8387(CC_GETX(), CC_GETY(), CC_GETWIDTH(), CC_GETHEIGHT(), int1);
        IF_SETHIDE(false, int3);
        script6739(5);
    };
    script8355(int0, int1);
    int6 = script8372(struct_getparam(int2, 3509), int1);
    script8370(int1, int6);
    if ((varbitplayer_27169 == 1)) {
        stack(int7);
        stack(int1);
        script21719();
        int8 = [];
        if (((int7 != -1) && (int8 == 1))) {
            stack(int7);
            stack(int1);
            script21721();
            stack(int7);
            stack(int1);
            script21711();
            script13842(int7);
        };
        script8390(int1);
    };
    script8705(int0);
    script8705(int1);
    script117(int0, int1);
    script19422(int1);
    script13842(int0);
    script13842(int1);
    return;
}