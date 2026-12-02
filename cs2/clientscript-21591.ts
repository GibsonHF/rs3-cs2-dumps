//
function script21591(): void {
    var string0 = "<sprite=21341> ";
    var string1 = "<br><sprite=21341> ";
    var int2 = 0;
    var int3 = 0;
    var string2 = "";
    int2 = enum_getvalue(0, 0, 1264 as cs2enum, struct_getparam(int0, 3746));
    int3 = enum_getvalue(0, 0, 1264 as cs2enum, struct_getparam(int0, 3748));
    stack("Theme");
    stack(int1);
    script21579();
    var int1 = [];
    string2 = `${string0}${enum_getvalue(0, 36, 12064, int2)}`;
    if ((int3 > 0)) {
        string2 = strconcat(string2, `${string1}${enum_getvalue(0, 36, 12064, int3)}`);
    };
    stack(string2);
    stack(int1);
    script21580();
    int1 = [];
    stack("Locations");
    stack(int1);
    script21579();
    int1 = [];
    string2 = `${string0}Floors ${inttostring(int2, 10)} - ${inttostring(struct_getparam(int0, 3747), 10)}`;
    if ((int3 > 0)) {
        string2 = strconcat(string2, `${string1}${inttostring(int3, 10)} - ${inttostring(struct_getparam(int0, 3749), 10)}`);
    };
    stack(string2);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}