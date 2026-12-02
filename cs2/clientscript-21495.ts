//
function script21495(): void {
    var int5 = int2;
    var int6 = 1;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    if ((int5 > 18)) {
        int5 = 18;
    };
    while ((int6 <= int5)) {
        stack(int1);
        stack(int6);
        script21494();
        [int8, int9, int10] = [];
        if ((int10 == 1)) {
            int7 = (10 + ((int6 - 1) * 18));
            IF_CREATECHILD(3, int8, int9, int0);
            CC_SETPOSITION(int7, int3, 0, 0);
            CC_SETSIZE(1, int4, 0, 0);
            CC_SETFILL(1);
            CC_SETCOLOUR(8824511);
            CC_SETTRANS(95);
        };
        int6 = (int6 + 1);
    };
    return;
}