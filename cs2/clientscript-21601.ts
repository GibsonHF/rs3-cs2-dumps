//
function script21601(): void {
    var string0 = "<sprite=21341> ";
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var string1 = "";
    stack("Tasks");
    stack(int1);
    script21579();
    var int1 = [];
    int2 = ENUM_GETOUTPUTCOUNT(int0);
    int3 = 1;
    while ((int3 <= int2)) {
        if ((int3 > 1)) {
            string1 = strconcat(string1, "<br>");
        };
        int4 = struct_getparam(enum_getvalue(0, 73, int0, int3), 460);
        string1 = strconcat(string1, `${string0}${enum_getvalue(0, 36, 1563, int4)}`);
        int3 = (int3 + 1);
    };
    stack(string1);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}