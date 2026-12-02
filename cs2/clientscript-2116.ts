//
function script2116(): number {
    var int0 = 1;
    var int1 = comp(-1, 65535);
    while ((int0 <= 12)) {
        int1 = enum_getvalue(0, 9, 5546 as cs2enum, (int0 - 1));
        if ((int1 != comp(-1, 65535))) {
            stack(int1);
            script2001(int0);
        };
        int1 = enum_getvalue(0, 9, 5548 as cs2enum, (int0 - 1));
        if ((int1 != comp(-1, 65535))) {
            stack(int1);
            script2001(int0);
        };
        int0 = (int0 + 1);
    };
    return;
}