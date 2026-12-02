//
function script21477(): void {
    var string0 = "";
    if ((quest_getparam(int0, 7836) != 42)) {
        string0 = enum_getvalue(0, 36, 3618 as cs2enum, quest_getparam(int0, 7836));
        if ((quest_getparam(int0, 7837) > 0)) {
            switch (MAP_LANG()) {
                case 0: {
                    string0 = `${string0} #${inttostring(quest_getparam(int0, 7837), 10)}.`;
                    break;
                }
                case 2: {
                    string0 = `${string0} n°${inttostring(quest_getparam(int0, 7837), 10)}.`;
                    break;
                }
                default: {
                    string0 = `${string0} ${inttostring(quest_getparam(int0, 7837), 10)}.`;
                    break;
                }
            };
        };
        string0 = `${string0} (${enum_getvalue(0, 36, 13275, quest_getparam(int0, 7831))}.)`;
        if ((STRING_LENGTH(quest_getparam(int0, 7888)) > 0)) {
            string0 = `${string0}<br>${quest_getparam(int0, 7888)}`;
        };
        stack("Quest Series & Age:");
        stack(string0);
        return;
    };
    string0 = `${enum_getvalue(0, 36, 13275, quest_getparam(int0, 7831))}.`;
    if ((STRING_LENGTH(quest_getparam(int0, 7888)) > 0)) {
        string0 = `${string0} (${quest_getparam(int0, 7888)})`;
    };
    stack("Age:");
    stack(string0);
    return;
}