//
function script8036(int0: number, int1: number): number {
    if ((int0 == -1)) {
        return 0;
    };
    var int2 = struct_getparam(int0, 2557);
    var int3 = struct_getparam(int0, 2558);
    var int4 = 0;
    if (((int2 <= 0) || (int1 <= 0))) {
        return 0;
    };
    while ((int4 < 5)) {
        if ((int4 != int3)) {
            stack(int2);
            stack(int4);
            script21274();
            if (BRANCH_EQUALS(int1)) {
                return 1;
            };
        };
        int4 = (int4 + 1);
    };
    return 0;
}