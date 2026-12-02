//
function script9296(int0: number, int1: number): number {
    stack(int6);
    script6769();
    if (BRANCH_EQUALS(0)) {
        return 0;
    };
    stack(int6);
    script19644();
    if (BRANCH_EQUALS(1)) {
        return 2;
    };
    stack(int0);
    stack(int1);
    stack(int2);
    stack(int4);
    var int7 = script9805(int5, int6);
    stack(int0);
    stack(int1);
    if ((script9295(int2, int3) == 1)) {
        return int7;
    };
    var int8 = script7242(int0);
    if ((int2 == (int8 + 1))) {
        return 1;
    };
    return 3;
}