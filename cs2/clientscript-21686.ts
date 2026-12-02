//
function script21686(): void {
    var int1 = 0;
    var int2 = 0;
    stack(int0);
    script21669();
    script21687();
    [int1, int2] = [];
    if ((int2 <= 0)) {
        stack(int0);
        script21669();
        script21670();
        if (BRANCH_EQUALS(1)) {
            stack(int2);
            stack(int2);
            stack(100);
            return;
        };
        stack(-1);
        stack(-1);
        stack(-1);
        return;
    };
    stack(int1);
    stack(int2);
    stack(SCALE(int1, int2, 100));
    return;
}