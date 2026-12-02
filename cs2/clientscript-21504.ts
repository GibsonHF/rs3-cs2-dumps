//
function script21504(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1;
    if ((int0 == -1)) {
        stack(-1);
        return;
    };
    int2 = (QUEST_QUESTREQ_COUNT(int0) + 12);
    while ((int1 < int2)) {
        stack(int0);
        stack(int1);
        script21503();
        [int4, int3] = [];
        if ((int4 != -1)) {
            stack(int1);
            return;
        };
        var int1 = (int1 + 1);
    };
    stack(-1);
    return;
}