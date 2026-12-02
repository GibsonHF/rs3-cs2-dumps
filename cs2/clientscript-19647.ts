//
function script19647(): void {
    if ((int0 == -1 as achievement)) {
        stack(-1);
        return;
    };
    if (((ACHIEVEMENT_SUBCAT(int0) != 4747 as category) && (ACHIEVEMENT_SUBCAT(int0) != 4748 as category))) {
        stack(-1);
        return;
    };
    var int1 = IF_SETPLAYERHEAD_SELF(WORLDMAP_LISTELEMENT_START(1613984, -1, 3, 0));
    unk11023(int1, 1613824, 1);
    var int2 = dbrow_findnext();
    var int3 = -1;
    while ((int2 != -1)) {
        int3 = dbrow_getfield(int2, 1613984, 0);
        if (((int3 != -1) && (quest_getparam(int3, 7158) == int0))) {
            stack(int2);
            script6769();
            if (BRANCH_EQUALS(1)) {
                stack(int2);
                return;
            };
        };
        int2 = dbrow_findnext();
    };
    stack(-1);
    return;
}