//
function script21798(): void {
    var int1 = 8;
    var string0 = "";
    var string1 = "<br><sprite=21341> ";
    var string2 = "<sprite=21341> ";
    stack("Requirements");
    stack(int1);
    script21579();
    int1 = [];
    string0 = strconcat(string0, `${string2}Ritual site (${script17498(script17507(int0))})`);
    if ((DB_GETFIELDCOUNT(int0, 962720) == 1)) {
        string0 = strconcat(string0, `${string1}${script17510(int0)}`);
    };
    string0 = strconcat(string0, `${string1}${inttostring(script17513(int0), 10)} component durability`);
    var int2 = -1;
    var int3 = script17512(int0);
    var int4 = -1;
    int4 = (int4 + 1);
    while ((int4 < int3)) {
        [int2, int3] = script17511(int0, int4);
        string0 = strconcat(string0, `${string1}${inttostring(int3, 10)} ${script17522(int2)}`);
    };
    string0 = strconcat(string0, `${string1}${inttostring(script17527(int0), 10)} light sources`);
    stack(string0);
    stack(int1);
    script21580();
    int1 = [];
    stack("Focus");
    stack(int1);
    script21579();
    int1 = [];
    var int5 = -1;
    var int6 = 0;
    var int7 = script17505(int0);
    int4 = -1;
    string0 = "";
    int4 = (int4 + 1);
    while ((int4 < int7)) {
        if ((STRING_LENGTH(string0) > 0)) {
            string0 = strconcat(string0, "<br>");
        };
        [int5, int6] = script17504(int0, -1, int4);
        string0 = strconcat(string0, `${string2}${inttostring(int6, 10)} ${OC_NAME(int5)}`);
    };
    stack(string0);
    stack(int1);
    script21580();
    int1 = [];
    stack("Output");
    stack(int1);
    script21579();
    int1 = [];
    var int8 = -1;
    var int9 = 0;
    var int10 = -1;
    var int11 = 0;
    var int12 = -1;
    var string3 = "";
    var int13 = 0;
    var int14 = DB_GETFIELDCOUNT(int0, 962784);
    var int15 = 0;
    var int16 = DB_GETFIELDCOUNT(int0, 962768);
    var int17 = 0;
    var int18 = DB_GETFIELDCOUNT(int0, 962800);
    var int19 = dbrow_getfield(int0, 962576, 0);
    int4 = -1;
    string0 = "";
    int4 = (int4 + 1);
    while ((int4 < int14)) {
        if ((STRING_LENGTH(string0) > 0)) {
            string0 = strconcat(string0, "<br>");
        };
        [int8, int9] = script17514(int0, int4);
        string0 = strconcat(string0, `${string2}${inttostring((int9 / 10), 10)} ${enum_getvalue(17, 36, 680, int8)} XP`);
    };
    int4 = -1;
    int4 = (int4 + 1);
    while ((int4 < int16)) {
        if ((STRING_LENGTH(string0) > 0)) {
            string0 = strconcat(string0, "<br>");
        };
        [int10, int15] = script17515(int0, int4);
        if ((int10 != -1)) {
            string0 = strconcat(string0, `${string2}${inttostring(int15, 10)} ${OC_NAME(int10)}`);
        };
    };
    int4 = -1;
    int4 = (int4 + 1);
    while ((int4 < int18)) {
        if ((STRING_LENGTH(string0) > 0)) {
            string0 = strconcat(string0, "<br>");
        };
        [int11, int12, int17] = script17516(int0, int4);
        if ((int12 != -1)) {
            string0 = strconcat(string0, `${string2}${inttostring(int17, 10)} ${OC_NAME(int12)}`);
        };
    };
    string3 = script17517(int0);
    if ((STRING_LENGTH(string3) > 0)) {
        string0 = strconcat(string0, `${string1}${string3}`);
    };
    stack(string0);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}