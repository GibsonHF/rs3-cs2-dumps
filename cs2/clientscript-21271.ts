//
function script21271(): void {
    var string0 = quest_getparam(int0, 7816);
    var int1 = quest_getparam(int0, 857);
    if (((STRING_LENGTH(string0) == STRING_LENGTH("None.")) && (int1 > 1))) {
        if ((int1 == 6)) {
            string0 = `${string0} Combat is scaled and you should bring appropriate equipment and food for your level.`;
        } else {
            string0 = `You must defeat an enemy of at least: ${enum_getvalue(0, 36, 3613, int1)}.`;
        };
    };
    stack(string0);
    return;
}