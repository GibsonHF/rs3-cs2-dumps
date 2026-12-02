//
function script1914(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1 as obj;
    while ((int3 < INV_SIZE(int0))) {
        int4 = INV_GETOBJ(int0, int3);
        stack(int2);
        stack(int4);
        stack(int1);
        script1863();
        int2 = ADD(MULTIPLY(INV_GETNUM(int0, int3)));
        int3 = (int3 + 1);
    };
    stack(int2);
    return;
}