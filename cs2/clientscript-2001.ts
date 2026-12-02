//
function script2001(int0: number): void {
    if ((script6354(int0) == 0)) {
        return;
    };
    var int2 = 1;
    if ((script1931() == 1)) {
        stack(int1);
        script1934();
        if (BRANCH_EQUALS(-1)) {
            int2 = 0;
        };
    };
    if (((int2 == 1) && (IF_GETHIDE(int0) == 0))) {
        script8808();
    };
    IF_SETHIDE(int2, int0);
    return;
}