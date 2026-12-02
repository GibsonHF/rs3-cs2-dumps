//
function script21510(): void {
    var int7 = -1 as cs2enum;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var string0 = "";
    if ((int2 == -1 as quest)) {
        stack(int5);
        stack(int1);
        stack(0);
        return;
    };
    int7 = enum_getvalue(3, 26, 6010 as cs2enum, int2);
    if ((int7 == -1 as cs2enum)) {
        stack(int5);
        stack(int1);
        stack(0);
        return;
    };
    int9 = ENUM_GETOUTPUTCOUNT(int7);
    while ((int8 < int9)) {
        string0 = enum_getvalue(0, 36, int7, int8);
        if ((strcmp(string0, "") != 0)) {
            stack(int0);
            stack(int1);
            stack(string0);
            stack(int3);
            stack(5);
            stack(int4);
            stack(int5);
            stack(int6);
            script21509();
            var int5 = [];
            var int1 = (int1 + 1);
            int10 = (int10 + 1);
        };
        int8 = (int8 + 1);
    };
    stack(int5);
    stack(int1);
    stack(int10);
    return;
}