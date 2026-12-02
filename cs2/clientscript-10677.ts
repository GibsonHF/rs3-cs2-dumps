//
function script10677(int0: number): void {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0)) {
        stack("");
        return;
    };
    var int1 = dbrow_getfield(int0, 1613984, 0);
    if ((int1 != -1)) {
        stack(quest_getparam(int1, 7814));
        return;
    };
    stack("");
    return;
}