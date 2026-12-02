//
function script7345(): void {
    var int0 = 97386510;
    var int1 = cc_getparam(4261);
    stack(1466368);
    stack(int1);
    DB_FIND(0);
    var int2 = dbrow_findnext();
    if ((int2 == -1)) {
        return;
    };
    var int3 = 200;
    if ((script6431() == 1)) {
        int3 = 300;
    };
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    [int4, int5, int6, int7] = script14244();
    var int8 = (((int6 - int4) - (2 * 5)) - (2 * 2));
    var int9 = ((((int7 - int5) - (2 * 5)) - (2 * 2)) - script20394(10));
    stack(int0);
    stack(int2);
    stack(int3);
    stack(0);
    script21782();
    var int10 = [];
    if ((int10 <= 0)) {
        return;
    };
    if ((((int10 > int9) && (DB_GETFIELDCOUNT(int2, 1466400) > 1)) && ((int3 * 2) <= int8))) {
        CC_DELETEALL(int0);
        int3 = (int3 * 2);
        stack(int0);
        stack(int2);
        stack(int3);
        stack(1);
        script21782();
        int10 = [];
    };
    IF_SETSIZE(int3, int10, 0, 0, int0);
    return;
}