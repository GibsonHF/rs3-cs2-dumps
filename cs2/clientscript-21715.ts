//
function script21715(): void {
    var int1 = 0;
    var int2 = -1;
    while ((int1 < 8)) {
        stack(int0);
        stack(int1);
        script21718();
        int2 = [];
        if ((int2 != -1)) {
            stack(int0);
            stack(int2);
            script21719();
            if ((BRANCH_EQUALS(1) && (script8314(int2) == int2))) {
                stack(int2);
                return;
            };
        };
        int1 = (int1 + 1);
    };
    stack(-1);
    return;
}