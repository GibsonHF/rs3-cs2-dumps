//
function script21598(): void {
    var string0 = "<sprite=21341> ";
    var string1 = "";
    switch (struct_getparam(int0, 2871)) {
        case 0: {
            string1 = `${string0}Standard spellbook`;
            break;
        }
        case 1: {
            string1 = `${string0}Ancient Magicks`;
            break;
        }
        case 2: {
            string1 = `${string0}Lunar spellbook`;
            break;
        }
    };
    if ((STRING_LENGTH(string1) > 0)) {
        stack("Spellbook");
        stack(int1);
        script21579();
        var int1 = [];
        stack(string1);
        stack(int1);
        script21580();
        int1 = [];
    };
    stack(int1);
    return;
}