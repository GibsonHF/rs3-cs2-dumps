//
function script21600(): void {
    var string0 = "<sprite=21341> ";
    var string1 = "<br><sprite=21341> ";
    var int2 = -1;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var string2 = "";
    stack("Tasks");
    stack(int1);
    script21579();
    var int1 = [];
    int3 = npc_getparam(int0, 50);
    int6 = npc_getparam(int0, 51);
    int7 = npc_getparam(int0, 862);
    int8 = npc_getparam(int0, 3003);
    int9 = npc_getparam(int0, 3004);
    if ((int3 > 0)) {
        string2 = strconcat(string2, `${string0}${enum_getvalue(0, 36, 1563, int3)}`);
    };
    if ((int6 > 0)) {
        string2 = strconcat(string2, `${string1}${enum_getvalue(0, 36, 1563, int6)}`);
    };
    if ((int7 > 0)) {
        string2 = strconcat(string2, `${string1}${enum_getvalue(0, 36, 1563, int7)}`);
    };
    if ((int8 > 0)) {
        string2 = strconcat(string2, `${string1}${enum_getvalue(0, 36, 1563, int8)}`);
    };
    if ((int9 > 0)) {
        string2 = strconcat(string2, `${string1}${enum_getvalue(0, 36, 1563, int9)}`);
    };
    stack(string2);
    stack(int1);
    script21580();
    int1 = [];
    string2 = "";
    stack("Assigned By");
    stack(int1);
    script21579();
    int1 = [];
    int10 = ENUM_GETOUTPUTCOUNT(17512 as cs2enum);
    int11 = 1;
    while ((int11 <= int10)) {
        int12 = enum_getvalue(0, 0, 17512, int11);
        int2 = enum_getvalue(0, 26, 14174, int12);
        int13 = ENUM_GETOUTPUTCOUNT(int2);
        int4 = 1;
        while ((int4 <= int13)) {
            int5 = struct_getparam(enum_getvalue(0, 73, int2, int4), 460);
            if ((((((int3 == int5) || (int6 == int5)) || (int7 == int5)) || (int8 == int5)) || (int9 == int5))) {
                if ((STRING_LENGTH(string2) > 0)) {
                    string2 = strconcat(string2, "<br>");
                };
                string2 = strconcat(string2, `${string0}${script10499(int12)}`);
                int4 = (int13 + 1);
            } else {
                int4 = (int4 + 1);
            };
        };
        int11 = (int11 + 1);
    };
    stack(string2);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}