//
function script10267(int0: number): number {
    stack(int0);
    script6769();
    if (BRANCH_EQUALS(0)) {
        return "";
    };
    var string0 = "";
    var string1 = "";
    [string0, string1] = dbrow_getfield(int0, 1613856, 0);
    if ((STRING_LENGTH(string0) > 0)) {
        if ((STRING_LENGTH(string1) > 0)) {
            if ((int1 == 1)) {
                return `${string0}${string1}`;
            };
            if ((int1 == 2)) {
                return string1;
            };
        };
        return string0;
    };
    if ((int1 == 2)) {
        return "";
    };
    var int2 = dbrow_getfield(int0, 1613984, 0);
    if ((int2 != -1)) {
        string0 = quest_getparam(int2, 5968);
        if (((int1 != 0) && (STRING_LENGTH(string0) > 0))) {
            return string0;
        };
        return script8220(int2);
    };
    var int3 = dbrow_getfield(int0, 1613968, 0);
    if ((int3 != -1)) {
        return script15321(int3);
    };
    return "";
}