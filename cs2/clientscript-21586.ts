//
function script21586(): void {
    var int1 = -1;
    var int2 = ENUM_GETOUTPUTCOUNT(5466 as cs2enum);
    var int3 = -1 as struct;
    int1 = (int1 + 1);
    while ((int1 < int2)) {
        int3 = enum_getvalue(0, 73, 5466 as cs2enum, int1);
        if ((struct_getparam(int3, 2213) == int0)) {
            stack(1);
            return;
        };
    };
    stack(0);
    return;
}