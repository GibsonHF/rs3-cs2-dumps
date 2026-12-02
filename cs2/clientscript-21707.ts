//
function script21707(): void {
    var int1 = 0;
    var int2 = 2;
    var int3 = -1;
    var int4 = -1;
    var string0 = "";
    while ((int1 < 8)) {
        if ((int2 <= 5)) {
            stack(int0);
            stack(int1);
            script21718();
            int3 = [];
            if ((int3 != -1)) {
                stack(int0);
                stack(int3);
                script21719();
                if (BRANCH_EQUALS(1)) {
                    int4 = script10405(int3);
                    string0 = struct_getparam(int4, 3493);
                    CC_SETOP(int2, string0);
                    int2 = (int2 + 1);
                };
            };
            int1 = (int1 + 1);
        };
        while ((int2 <= 5)) {
            CC_SETOP(int2, "");
            int2 = (int2 + 1);
        };
        return;
    };
    while ((int2 <= 5)) {
        CC_SETOP(int2, "");
        int2 = (int2 + 1);
    };
    return;
}