//
function script7230(int0: number, int1: number): number {
    if (((int0 == -1) || (int1 < 0))) {
        return -1;
    };
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = -1;
    while ((int2 <= int1)) {
        [int4, int5, int5, int5, int5, int5, int5, int6] = dbrow_getfield(int0, 1605776, int2);
        if ((int4 != 0)) {
            stack(int6);
            script6769();
            if (BRANCH_EQUALS(1)) {
                if ((int2 == int1)) {
                    return int3;
                };
                int3 = (int3 + 1);
            };
        };
        int2 = (int2 + 1);
    };
    return -1;
}