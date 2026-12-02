//
function script19646(): void {
    if ((int0 == -1)) {
        stack(-1);
        return;
    };
    stack(1613968);
    stack(int0);
    DB_FIND(0);
    var int1 = dbrow_findnext();
    while ((int1 != -1)) {
        stack(int1);
        script6769();
        if (BRANCH_EQUALS(1)) {
            stack(int1);
            return;
        };
    };
    stack(-1);
    return;
}