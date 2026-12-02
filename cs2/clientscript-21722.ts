//
function script21722(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1;
    while ((int2 < 8)) {
        stack(int0);
        stack(int2);
        script21718();
        int4 = [];
        if ((int4 != -1)) {
            stack(int0);
            stack(int4);
            script21719();
            if (BRANCH_EQUALS(1)) {
                if ((int4 == int1)) {
                    stack(int3);
                    return;
                };
                int3 = (int3 + 1);
            };
        };
        int2 = (int2 + 1);
    };
    stack(0);
    return;
}