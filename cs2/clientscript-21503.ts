//
function script21503(): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = -1;
    var int5 = -1 as quest;
    if ((int0 == -1 as quest)) {
        stack(-1);
        stack(0);
        return;
    };
    int2 = QUEST_QUESTREQ_COUNT(int0);
    if ((int1 < int2)) {
        int5 = QUEST_QUESTREQ(int0, int1);
        if (((int5 != -1 as quest) && (quest_getparam(int5, 9462) == false))) {
            stack(int5);
            stack(1);
            return;
        };
        stack(-1);
        stack(0);
        return;
    };
    int3 = ((int1 - int2) + 1);
    if (((int3 >= 1) && (int3 <= 12))) {
        stack(int0);
        stack(int3);
        script21512();
        int4 = [];
        if ((int4 > 0)) {
            int5 = enum_getvalue(0, 3, 2252, int4);
            if (((int5 != -1) && (quest_getparam(int5, 9462) == 0))) {
                stack(int5);
                stack(2);
                return;
            };
        };
    };
    stack(-1);
    stack(0);
    return;
}