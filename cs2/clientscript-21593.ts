//
function script21593(): void {
    var string0 = "<sprite=21341> ";
    var string1 = "";
    switch (dbrow_getfield(int0, 119552, 0)) {
        case 1: {
            string1 = "Small pen (Manor Farm)";
            break;
        }
        case 2: {
            string1 = "Medium pen (Manor Farm)";
            break;
        }
        case 3: {
            string1 = "Large pen (Manor Farm)";
            break;
        }
        case 4: {
            string1 = "Small pen (Anachronia Dinosaur Farm)";
            break;
        }
        case 5: {
            string1 = "Medium pen (Anachronia Dinosaur Farm)";
            break;
        }
        case 6: {
            string1 = "Large pen (Anachronia Dinosaur Farm)";
            break;
        }
        case 7: {
            string1 = "Any pen (Anachronia Dinosaur Farm)";
            break;
        }
        default: {
            string1 = "Any pen (Manor Farm)";
            break;
        }
    };
    stack("Pen");
    stack(int1);
    script21579();
    var int1 = [];
    stack(`${string0}${string1}`);
    stack(int1);
    script21580();
    int1 = [];
    var int2 = 0;
    var int3 = DB_GETFIELDCOUNT(int0, 119088);
    var string2 = "";
    var string3 = "";
    while ((int2 < int3)) {
        string3 = "";
        switch (dbrow_getfield(int0, 119088, int2)) {
            case 0: {
                string3 = "Does not need food";
                break;
            }
            case 1: {
                string3 = "Vegetables";
                break;
            }
            case 2: {
                string3 = "Fruit";
                break;
            }
            case 3: {
                string3 = "Meat";
                break;
            }
            case 4: {
                string3 = "Mushrooms";
                break;
            }
            case 5: {
                string3 = "Fish";
                break;
            }
            case 6: {
                string3 = "Flowers";
                break;
            }
            case 8: {
                string3 = "Seeds";
                break;
            }
            case 7: {
                string3 = "Anything";
                break;
            }
            case 9: {
                string3 = "Insects";
                break;
            }
        };
        if ((STRING_LENGTH(string3) > 0)) {
            if ((STRING_LENGTH(string2) > 0)) {
                string2 = strconcat(string2, "<br>");
            };
            string2 = strconcat(string2, `${string0}${string3}`);
        };
        int2 = (int2 + 1);
    };
    if ((STRING_LENGTH(string2) == 0)) {
        string2 = `${string0}Does not need food`;
    };
    stack("Food");
    stack(int1);
    script21579();
    int1 = [];
    stack(string2);
    stack(int1);
    script21580();
    int1 = [];
    stack(int1);
    return;
}