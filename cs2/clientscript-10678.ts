//
function script10678(int0: number): void {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0)) {
        stack(0);
        return;
    };
    if ((dbrow_getfield(int0, 1614272, 0) != -1)) {
        stack(1);
        return;
    };
    if ((dbrow_getfield(int0, 1613984, 0) != -1)) {
        stack(1);
        return;
    };
    stack(0);
    return;
}