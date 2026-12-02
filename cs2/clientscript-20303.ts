//
function script20303(int0: number, int1: number, int2: number): void {
    if ((int2 != 1)) {
        if ((script8292(22, 2) == 1)) {
            return;
        };
        script8287(22, 2);
        return;
    };
    var int3 = script20302(int1);
    if ((int3 == -1)) {
        return;
    };
    var int4 = quest_getparam(int3, 1345);
    if ((int4 == -1)) {
        return;
    };
    var int5 = comp(1361, 1);  // league_child_tasks:quest_trigger
    if ((int0 == 96927764)) {
        int5 = comp(1479, 1);  // league_parent_tasks:quest_trigger
    };
    CC_CREATE(int5, 0, int4);
    CC_SETSIZE(1, 1, 0, 0);
    CC_SETOP(1, "Goto");
    CC_TRIGGEROP(1);
    script8287(17, 1);
    return;
}