//
function script19630(int0: number): number {
    script21747();
    var int1 = [];
    var int2 = 0;
    if ((int0 == 0)) {
        int2 = (8 + (int1 * 32));
    } else {
        int2 = (8 + (((int1 / 2) + MODULO(int1, 2)) * 32));
    };
    script21726();
    if (BRANCH_EQUALS(1)) {
        if ((int0 == 1)) {
            int2 = (int2 + 48);
        } else {
            int2 = (int2 + 32);
        };
    };
    return MAX(210, int2);
}