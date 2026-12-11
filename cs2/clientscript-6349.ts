//
function script6349(int0: number, int1: number, int2: number): [number, number] {
    var int3 = comp(-1, 65535);
    var int4 = -1;
    if ((int2 != -1)) {
        if (((int2 < 128) || (int2 > 1000))) {
            [int0, int1] = script8064(int2);
        } else {
            switch (int2) {
                case 150: {
                    [int3, int4] = script8064(2);
                    if ((int3 == comp(-1, 65535))) {
                        int0 = comp(1473, 4);  // toplevel_v2_inventory:slot_layer
                    } else if ((int3 == struct_getparam(script10405(2), 3514))) {
                        int0 = comp(1474, 7);  // toplevel_v2_parent_suboverlay_inventory:slot_layer
                    } else {
                        int0 = int3;
                        int1 = int4;
                    };
                    break;
                }
                case 151: {
                    [int3, int4] = script8064(3);
                    if ((int3 == comp(-1, 65535))) {
                        int0 = comp(1464, 14);  // toplevel_v2_worn:slot_layer
                    } else if ((int3 == struct_getparam(script10405(3), 3514))) {
                        int0 = comp(1462, 17);  // toplevel_v2_parent_suboverlay_worn:slot_layer
                    } else {
                        int0 = int3;
                        int1 = int4;
                    };
                    break;
                }
                case 153: {
                    if ((varplayer_303 == 1)) {
                        int0 = comp(1265, 36);  // shop_main:shops_buy_tab
                        int1 = -1;
                    };
                    break;
                }
                case 154: {
                    if ((varplayer_303 == 0)) {
                        int0 = comp(1265, 27);  // shop_main:shops_sell_tab
                        int1 = -1;
                    };
                    break;
                }
                case 155: {
                    [int3, int4] = script8064(4);
                    if ((int3 == comp(-1, 65535))) {
                        int0 = comp(1458, 41);  // toplevel_v2_prayer:prayer_buttons
                    } else if ((int3 == struct_getparam(script10405(4), 3514))) {
                        int0 = comp(1457, 16);  // toplevel_v2_parent_suboverlay_prayer:prayer_buttons
                    } else {
                        int0 = int3;
                        int1 = int4;
                    };
                    break;
                }
                case 157: {
                    [int0, int1] = script8065(1, 1);
                    break;
                }
                case 180: {
                    [int0, int1] = script8065(1, 6);
                    break;
                }
                case 185: {
                    [int0, int1] = script8065(1, 3);
                    break;
                }
                case 156: {
                    [int0, int1] = script7169(6932, 6934, 12047);
                    break;
                }
                case 159: {
                    [int0, int1] = script7169(6939, 6947, 52);
                    break;
                }
                case 160: {
                    [int0, int1] = script7169(6943, 13202, 53);
                    break;
                }
                case 161: {
                    [int0, int1] = script7169(6945, 11348, 882);
                    break;
                }
                case 162: {
                    [int0, int1] = script7169(6939, 6947, 50);
                    break;
                }
                case 163: {
                    [int0, int1] = script7169(-1, 7046, 1777);
                    break;
                }
                case 164: {
                    [int0, int1] = script7169(6941, 11345, 841);
                    break;
                }
                case 165: {
                    [int0, int1] = script7169(6838, 6841, 249);
                    break;
                }
                case 166: {
                    [int0, int1] = script7169(6838, 6842, 91);
                    break;
                }
                case 167: {
                    [int0, int1] = script7169(6838, 6843, 121);
                    break;
                }
                case 168: {
                    [int0, int1] = script7169(8403, 6991, 1059);
                    break;
                }
                case 169: {
                    [int0, int1] = script7169(6809, 6797, 13433);
                    break;
                }
                case 171: {
                    [int0, int1] = script7169(-1, 6989, 1741);
                    break;
                }
                case 175: {
                    [int0, int1] = script8066(29);
                    break;
                }
                case 195: {
                    [int0, int1] = script8065(14, 1);
                    break;
                }
                case 176: {
                    [int0, int1] = script8065(17, 1);
                    break;
                }
                case 177: {
                    [int0, int1] = script8064(5);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18791 == 1)) {
                            int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                            int1 = 14;
                        } else {
                            int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                            int1 = 8;
                        };
                    };
                    break;
                }
                case 204: {
                    [int0, int1] = script8064(5);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18791 == 1)) {
                            int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                            int1 = 16;
                        } else {
                            int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                            int1 = 8;
                        };
                    };
                    break;
                }
                case 205: {
                    [int0, int1] = script8064(6);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18787 == 0)) {
                            int0 = comp(1460, 1);  // toplevel_v2_window_ability_book_melee:abilities_layer
                            int1 = 19;
                        } else {
                            int0 = comp(1460, 5);  // toplevel_v2_window_ability_book_melee:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 206: {
                    [int0, int1] = script8064(7);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18789 == 0)) {
                            int0 = comp(1452, 1);  // toplevel_v2_window_ability_book_ranged:abilities_layer
                            int1 = 6;
                        } else {
                            int0 = comp(1452, 7);  // toplevel_v2_window_ability_book_ranged:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 207: {
                    [int0, int1] = script8064(5);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18791 == 0)) {
                            int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                            int1 = 7;
                        } else {
                            int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 208: {
                    [int0, int1] = script8064(6);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18787 == 0)) {
                            int0 = comp(1460, 1);  // toplevel_v2_window_ability_book_melee:abilities_layer
                            int1 = 5;
                        } else {
                            int0 = comp(1460, 5);  // toplevel_v2_window_ability_book_melee:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 209: {
                    [int0, int1] = script8064(7);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18789 == 0)) {
                            int0 = comp(1452, 1);  // toplevel_v2_window_ability_book_ranged:abilities_layer
                            int1 = 9;
                        } else {
                            int0 = comp(1452, 7);  // toplevel_v2_window_ability_book_ranged:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 210: {
                    [int0, int1] = script8064(5);
                    if ((int0 == comp(-1, 65535))) {
                        if ((varbitplayer_18791 == 0)) {
                            int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                            int1 = 11;
                        } else {
                            int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                            int1 = 7;
                        };
                    };
                    break;
                }
                case 178: {
                    [int0, int1] = script8065(1, 5);
                    break;
                }
                case 179: {
                    [int0, int1] = script8065(3, 3);
                    break;
                }
                case 181: {
                    [int0, int1] = script7169(6809, 6797, 30075);
                    break;
                }
                case 182: {
                    [int0, int1] = script7169(7079, 7083, 2349);
                    break;
                }
                case 183: {
                    [int0, int1] = script7169(-1, 8076, 30061);
                    break;
                }
                case 184: {
                    [int0, int1] = script8065(4, 1);
                    break;
                }
                case 187: {
                    int0 = script16378();
                    int1 = -1;
                    if ((int0 == comp(-1, 65535))) {
                        var int2 = -1;
                    };
                    break;
                }
                case 188: {
                    int0 = comp(1450, 3);  // toplevel_v2_parent_suboverlay_ability_book_melee:abilities_layer
                    int1 = 19;
                    break;
                }
                case 189: {
                    int0 = comp(1450, 3);  // toplevel_v2_parent_suboverlay_ability_book_melee:abilities_layer
                    int1 = 5;
                    break;
                }
                case 190: {
                    int0 = comp(1456, 1);  // toplevel_v2_parent_suboverlay_ability_book_ranged:abilities_layer
                    int1 = 1;
                    break;
                }
                case 191: {
                    int0 = comp(1459, 1);  // toplevel_v2_parent_suboverlay_ability_book_magic:abilities_layer
                    int1 = 1;
                    break;
                }
                case 192: {
                    [int0, int1] = script8065(8, 1);
                    break;
                }
                case 193: {
                    [int0, int1] = script8065(15, 1);
                    break;
                }
                case 194: {
                    [int0, int1] = script8065(4, 6);
                    break;
                }
                case 219: {
                    [int0, int1] = script13507(6, 6, 95682565, 7);
                    break;
                }
                case 198: {
                    [int0, int1] = script13507(33, 5, 95748103, 7);
                    break;
                }
                case 199: {
                    [int0, int1] = script13507(34, 5, 95748103, 8);
                    break;
                }
                case 200: {
                    [int0, int1] = script13507(35, 5, 95748103, 9);
                    break;
                }
                case 201: {
                    [int0, int1] = script13507(36, 5, 95748103, 10);
                    break;
                }
                case 216: {
                    [int0, int1] = script13507(43, 42, 79888391, 7);
                    break;
                }
                case 217: {
                    [int0, int1] = script13507(44, 42, 79888391, 8);
                    break;
                }
                case 202: {
                    [int0, int1] = script13507(39, 8, 123404295, 7);
                    break;
                }
                case 203: {
                    [int0, int1] = script13507(40, 8, 123404295, 8);
                    break;
                }
                case 212: {
                    if ((IF_GETHIDE(comp(176, 30)) == true)) {  // dino_base_camp:worker_layer
                        if ((((varbitplayer_44275 == 0) || (varbitplayer_44276 == 0)) || (varbitplayer_44279 == 0))) {
                            int0 = comp(176, 7);  // dino_base_camp:worker_dropdown_build_layer
                        } else {
                            int0 = comp(176, 36);  // dino_base_camp:worker_click_layer
                            if ((varbitplayer_44275 == 0)) {
                                int1 = 2;
                            } else if ((varbitplayer_44276 == 0)) {
                                int1 = 5;
                            } else if ((varbitplayer_44279 == 0)) {
                                int1 = 14;
                            } else {
                                int0 = comp(-1, 65535);
                            };
                        };
                    } else {
                        int0 = comp(176, 36);  // dino_base_camp:worker_click_layer
                        if ((varbitplayer_44275 == 0)) {
                            int1 = 2;
                        } else if ((varbitplayer_44276 == 0)) {
                            int1 = 5;
                        } else if ((varbitplayer_44279 == 0)) {
                            int1 = 14;
                        } else {
                            int0 = comp(-1, 65535);
                        };
                    };
                    break;
                }
                case 213: {
                    if ((varbitplayer_44262 == 0)) {
                        if ((IF_GETHIDE(comp(176, 30)) == false)) {  // dino_base_camp:worker_layer
                            int0 = comp(176, 7);  // dino_base_camp:worker_dropdown_build_layer
                        } else if ((varbitplayer_44287 != 1)) {
                            int0 = comp(176, 13);  // dino_base_camp:building_click_layer
                            int1 = 0;
                        } else {
                            int0 = comp(176, 27);  // dino_base_camp:building_build_button
                            int1 = -1;
                        };
                    };
                    break;
                }
                case 214: {
                    if (((varbitplayer_46463 == 85) && (enum_getreversecount(74, 14090 as cs2enum, 2891) > 0))) {
                        if ((IF_GETHIDE(comp(691, 73)) == true)) {  // arch_relic_management:popup_window
                            if ((varclient_6761 != enum_getreverseindex(74, 0, 14090 as cs2enum, 2891, 0))) {
                                int0 = comp(691, 65);  // arch_relic_management:relic_info_list_control_layer
                                int1 = enum_getreverseindex(74, 0, 14090 as cs2enum, 2891, 0);
                            } else {
                                int0 = comp(691, 70);  // arch_relic_management:relic_info_button_layer
                            };
                        } else if ((IF_GETHIDE(comp(691, 77)) == false)) {  // arch_relic_management:unlock_window
                            int0 = comp(691, 86);  // arch_relic_management:unlock_continue_button_layer
                        } else if ((IF_GETHIDE(comp(691, 75)) == false)) {  // arch_relic_management:confirmation_window
                            if ((varclient_6760 != 1)) {
                                int0 = comp(691, 146);  // arch_relic_management:confirmation_relic_slot_1_layer
                            } else {
                                int0 = comp(691, 159);  // arch_relic_management:confirmation_confirm_button_layer
                            };
                        };
                    };
                    break;
                }
                case 215: {
                    switch (varbitplayer_46466) {
                        case 0: {
                            if ((IF_GETHIDE(comp(693, 30)) == true)) {  // arch_research_management:panel_background_layer
                                int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                            } else if ((varplayer_9288 == 14496 as cs2enum)) {
                                if ((varplayer_9289 == 0)) {
                                    int0 = comp(693, 110);  // arch_research_management:researcher_info_button_layer
                                } else {
                                    int0 = comp(693, 168);  // arch_research_management:accordion_intern_control_layer
                                    int1 = 0;
                                };
                            } else {
                                int0 = comp(693, 168);  // arch_research_management:accordion_intern_control_layer
                                int1 = 0;
                            };
                            break;
                        }
                        case 5: {
                            if ((IF_GETHIDE(comp(693, 30)) == false)) {  // arch_research_management:panel_background_layer
                                int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                            } else if ((IF_GETHIDE(comp(693, 117)) == true)) {  // arch_research_management:popup_build_layer
                                int0 = comp(693, 193);  // arch_research_management:research_info_button_layer
                            } else {
                                int0 = comp(693, 118);  // arch_research_management:popup_control_layer
                                int1 = 1;
                            };
                            break;
                        }
                        case 10: {
                            if ((IF_GETHIDE(comp(693, 30)) == false)) {  // arch_research_management:panel_background_layer
                                int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                            } else if ((IF_GETHIDE(comp(693, 117)) == true)) {  // arch_research_management:popup_build_layer
                                int0 = comp(693, 193);  // arch_research_management:research_info_button_layer
                            } else {
                                int0 = comp(693, 118);  // arch_research_management:popup_control_layer
                                int1 = 1;
                            };
                            break;
                        }
                    };
                    break;
                }
                case 218: {
                    switch (varbitplayer_53551) {
                        case 1:
                        case 5: {
                            if ((varclient_7216 == 0)) {
                                if ((varclient_7217 == 0)) {
                                    if ((IF_GETHIDE(comp(1222, 56)) == true)) {  // skill_tree:node_confirmation_window
                                        int0 = comp(1222, 34);  // skill_tree:node_info_footer_layer
                                    } else {
                                        int0 = comp(1222, 70);  // skill_tree:node_confirmation_confirm_button_layer
                                    };
                                } else {
                                    int0 = comp(1222, 27);  // skill_tree:tree_content_control_layer
                                    int1 = script17441(0, (0 + 1));
                                };
                            } else {
                                int0 = comp(1222, 27);  // skill_tree:tree_content_control_layer
                                int1 = script17441(0, (0 + 1));
                            };
                            break;
                        }
                    };
                    break;
                }
            };
        };
    } else {
        switch (int2) {
            case 150: {
                [int3, int4] = script8064(2);
                if ((int3 == comp(-1, 65535))) {
                    int0 = comp(1473, 4);  // toplevel_v2_inventory:slot_layer
                } else if ((int3 == struct_getparam(script10405(2), 3514))) {
                    int0 = comp(1474, 7);  // toplevel_v2_parent_suboverlay_inventory:slot_layer
                } else {
                    int0 = int3;
                    int1 = int4;
                };
                break;
            }
            case 151: {
                [int3, int4] = script8064(3);
                if ((int3 == comp(-1, 65535))) {
                    int0 = comp(1464, 14);  // toplevel_v2_worn:slot_layer
                } else if ((int3 == struct_getparam(script10405(3), 3514))) {
                    int0 = comp(1462, 17);  // toplevel_v2_parent_suboverlay_worn:slot_layer
                } else {
                    int0 = int3;
                    int1 = int4;
                };
                break;
            }
            case 153: {
                if ((varplayer_303 == 1)) {
                    int0 = comp(1265, 36);  // shop_main:shops_buy_tab
                    int1 = -1;
                };
                break;
            }
            case 154: {
                if ((varplayer_303 == 0)) {
                    int0 = comp(1265, 27);  // shop_main:shops_sell_tab
                    int1 = -1;
                };
                break;
            }
            case 155: {
                [int3, int4] = script8064(4);
                if ((int3 == comp(-1, 65535))) {
                    int0 = comp(1458, 41);  // toplevel_v2_prayer:prayer_buttons
                } else if ((int3 == struct_getparam(script10405(4), 3514))) {
                    int0 = comp(1457, 16);  // toplevel_v2_parent_suboverlay_prayer:prayer_buttons
                } else {
                    int0 = int3;
                    int1 = int4;
                };
                break;
            }
            case 157: {
                [int0, int1] = script8065(1, 1);
                break;
            }
            case 180: {
                [int0, int1] = script8065(1, 6);
                break;
            }
            case 185: {
                [int0, int1] = script8065(1, 3);
                break;
            }
            case 156: {
                [int0, int1] = script7169(6932, 6934, 12047);
                break;
            }
            case 159: {
                [int0, int1] = script7169(6939, 6947, 52);
                break;
            }
            case 160: {
                [int0, int1] = script7169(6943, 13202, 53);
                break;
            }
            case 161: {
                [int0, int1] = script7169(6945, 11348, 882);
                break;
            }
            case 162: {
                [int0, int1] = script7169(6939, 6947, 50);
                break;
            }
            case 163: {
                [int0, int1] = script7169(-1, 7046, 1777);
                break;
            }
            case 164: {
                [int0, int1] = script7169(6941, 11345, 841);
                break;
            }
            case 165: {
                [int0, int1] = script7169(6838, 6841, 249);
                break;
            }
            case 166: {
                [int0, int1] = script7169(6838, 6842, 91);
                break;
            }
            case 167: {
                [int0, int1] = script7169(6838, 6843, 121);
                break;
            }
            case 168: {
                [int0, int1] = script7169(8403, 6991, 1059);
                break;
            }
            case 169: {
                [int0, int1] = script7169(6809, 6797, 13433);
                break;
            }
            case 171: {
                [int0, int1] = script7169(-1, 6989, 1741);
                break;
            }
            case 175: {
                [int0, int1] = script8066(29);
                break;
            }
            case 195: {
                [int0, int1] = script8065(14, 1);
                break;
            }
            case 176: {
                [int0, int1] = script8065(17, 1);
                break;
            }
            case 177: {
                [int0, int1] = script8064(5);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18791 == 1)) {
                        int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                        int1 = 14;
                    } else {
                        int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                        int1 = 8;
                    };
                };
                break;
            }
            case 204: {
                [int0, int1] = script8064(5);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18791 == 1)) {
                        int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                        int1 = 16;
                    } else {
                        int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                        int1 = 8;
                    };
                };
                break;
            }
            case 205: {
                [int0, int1] = script8064(6);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18787 == 0)) {
                        int0 = comp(1460, 1);  // toplevel_v2_window_ability_book_melee:abilities_layer
                        int1 = 19;
                    } else {
                        int0 = comp(1460, 5);  // toplevel_v2_window_ability_book_melee:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 206: {
                [int0, int1] = script8064(7);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18789 == 0)) {
                        int0 = comp(1452, 1);  // toplevel_v2_window_ability_book_ranged:abilities_layer
                        int1 = 6;
                    } else {
                        int0 = comp(1452, 7);  // toplevel_v2_window_ability_book_ranged:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 207: {
                [int0, int1] = script8064(5);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18791 == 0)) {
                        int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                        int1 = 7;
                    } else {
                        int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 208: {
                [int0, int1] = script8064(6);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18787 == 0)) {
                        int0 = comp(1460, 1);  // toplevel_v2_window_ability_book_melee:abilities_layer
                        int1 = 5;
                    } else {
                        int0 = comp(1460, 5);  // toplevel_v2_window_ability_book_melee:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 209: {
                [int0, int1] = script8064(7);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18789 == 0)) {
                        int0 = comp(1452, 1);  // toplevel_v2_window_ability_book_ranged:abilities_layer
                        int1 = 9;
                    } else {
                        int0 = comp(1452, 7);  // toplevel_v2_window_ability_book_ranged:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 210: {
                [int0, int1] = script8064(5);
                if ((int0 == comp(-1, 65535))) {
                    if ((varbitplayer_18791 == 0)) {
                        int0 = comp(1461, 1);  // toplevel_v2_window_ability_book_magic:abilities_layer
                        int1 = 11;
                    } else {
                        int0 = comp(1461, 7);  // toplevel_v2_window_ability_book_magic:category_buttons_layer
                        int1 = 7;
                    };
                };
                break;
            }
            case 178: {
                [int0, int1] = script8065(1, 5);
                break;
            }
            case 179: {
                [int0, int1] = script8065(3, 3);
                break;
            }
            case 181: {
                [int0, int1] = script7169(6809, 6797, 30075);
                break;
            }
            case 182: {
                [int0, int1] = script7169(7079, 7083, 2349);
                break;
            }
            case 183: {
                [int0, int1] = script7169(-1, 8076, 30061);
                break;
            }
            case 184: {
                [int0, int1] = script8065(4, 1);
                break;
            }
            case 187: {
                int0 = script16378();
                int1 = -1;
                if ((int0 == comp(-1, 65535))) {
                    int2 = -1;
                };
                break;
            }
            case 188: {
                int0 = comp(1450, 3);  // toplevel_v2_parent_suboverlay_ability_book_melee:abilities_layer
                int1 = 19;
                break;
            }
            case 189: {
                int0 = comp(1450, 3);  // toplevel_v2_parent_suboverlay_ability_book_melee:abilities_layer
                int1 = 5;
                break;
            }
            case 190: {
                int0 = comp(1456, 1);  // toplevel_v2_parent_suboverlay_ability_book_ranged:abilities_layer
                int1 = 1;
                break;
            }
            case 191: {
                int0 = comp(1459, 1);  // toplevel_v2_parent_suboverlay_ability_book_magic:abilities_layer
                int1 = 1;
                break;
            }
            case 192: {
                [int0, int1] = script8065(8, 1);
                break;
            }
            case 193: {
                [int0, int1] = script8065(15, 1);
                break;
            }
            case 194: {
                [int0, int1] = script8065(4, 6);
                break;
            }
            case 219: {
                [int0, int1] = script13507(6, 6, 95682565, 7);
                break;
            }
            case 198: {
                [int0, int1] = script13507(33, 5, 95748103, 7);
                break;
            }
            case 199: {
                [int0, int1] = script13507(34, 5, 95748103, 8);
                break;
            }
            case 200: {
                [int0, int1] = script13507(35, 5, 95748103, 9);
                break;
            }
            case 201: {
                [int0, int1] = script13507(36, 5, 95748103, 10);
                break;
            }
            case 216: {
                [int0, int1] = script13507(43, 42, 79888391, 7);
                break;
            }
            case 217: {
                [int0, int1] = script13507(44, 42, 79888391, 8);
                break;
            }
            case 202: {
                [int0, int1] = script13507(39, 8, 123404295, 7);
                break;
            }
            case 203: {
                [int0, int1] = script13507(40, 8, 123404295, 8);
                break;
            }
            case 212: {
                if ((IF_GETHIDE(comp(176, 30)) == true)) {  // dino_base_camp:worker_layer
                    if ((((varbitplayer_44275 == 0) || (varbitplayer_44276 == 0)) || (varbitplayer_44279 == 0))) {
                        int0 = comp(176, 7);  // dino_base_camp:worker_dropdown_build_layer
                    } else {
                        int0 = comp(176, 36);  // dino_base_camp:worker_click_layer
                        if ((varbitplayer_44275 == 0)) {
                            int1 = 2;
                        } else if ((varbitplayer_44276 == 0)) {
                            int1 = 5;
                        } else if ((varbitplayer_44279 == 0)) {
                            int1 = 14;
                        } else {
                            int0 = comp(-1, 65535);
                        };
                    };
                } else {
                    int0 = comp(176, 36);  // dino_base_camp:worker_click_layer
                    if ((varbitplayer_44275 == 0)) {
                        int1 = 2;
                    } else if ((varbitplayer_44276 == 0)) {
                        int1 = 5;
                    } else if ((varbitplayer_44279 == 0)) {
                        int1 = 14;
                    } else {
                        int0 = comp(-1, 65535);
                    };
                };
                break;
            }
            case 213: {
                if ((varbitplayer_44262 == 0)) {
                    if ((IF_GETHIDE(comp(176, 30)) == false)) {  // dino_base_camp:worker_layer
                        int0 = comp(176, 7);  // dino_base_camp:worker_dropdown_build_layer
                    } else if ((varbitplayer_44287 != 1)) {
                        int0 = comp(176, 13);  // dino_base_camp:building_click_layer
                        int1 = 0;
                    } else {
                        int0 = comp(176, 27);  // dino_base_camp:building_build_button
                        int1 = -1;
                    };
                };
                break;
            }
            case 214: {
                if (((varbitplayer_46463 == 85) && (enum_getreversecount(74, 14090 as cs2enum, 2891) > 0))) {
                    if ((IF_GETHIDE(comp(691, 73)) == true)) {  // arch_relic_management:popup_window
                        if ((varclient_6761 != enum_getreverseindex(74, 0, 14090 as cs2enum, 2891, 0))) {
                            int0 = comp(691, 65);  // arch_relic_management:relic_info_list_control_layer
                            int1 = enum_getreverseindex(74, 0, 14090 as cs2enum, 2891, 0);
                        } else {
                            int0 = comp(691, 70);  // arch_relic_management:relic_info_button_layer
                        };
                    } else if ((IF_GETHIDE(comp(691, 77)) == false)) {  // arch_relic_management:unlock_window
                        int0 = comp(691, 86);  // arch_relic_management:unlock_continue_button_layer
                    } else if ((IF_GETHIDE(comp(691, 75)) == false)) {  // arch_relic_management:confirmation_window
                        if ((varclient_6760 != 1)) {
                            int0 = comp(691, 146);  // arch_relic_management:confirmation_relic_slot_1_layer
                        } else {
                            int0 = comp(691, 159);  // arch_relic_management:confirmation_confirm_button_layer
                        };
                    };
                };
                break;
            }
            case 215: {
                switch (varbitplayer_46466) {
                    case 0: {
                        if ((IF_GETHIDE(comp(693, 30)) == true)) {  // arch_research_management:panel_background_layer
                            int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                        } else if ((varplayer_9288 == 14496 as cs2enum)) {
                            if ((varplayer_9289 == 0)) {
                                int0 = comp(693, 110);  // arch_research_management:researcher_info_button_layer
                            } else {
                                int0 = comp(693, 168);  // arch_research_management:accordion_intern_control_layer
                                int1 = 0;
                            };
                        } else {
                            int0 = comp(693, 168);  // arch_research_management:accordion_intern_control_layer
                            int1 = 0;
                        };
                        break;
                    }
                    case 5: {
                        if ((IF_GETHIDE(comp(693, 30)) == false)) {  // arch_research_management:panel_background_layer
                            int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                        } else if ((IF_GETHIDE(comp(693, 117)) == true)) {  // arch_research_management:popup_build_layer
                            int0 = comp(693, 193);  // arch_research_management:research_info_button_layer
                        } else {
                            int0 = comp(693, 118);  // arch_research_management:popup_control_layer
                            int1 = 1;
                        };
                        break;
                    }
                    case 10: {
                        if ((IF_GETHIDE(comp(693, 30)) == false)) {  // arch_research_management:panel_background_layer
                            int0 = comp(693, 22);  // arch_research_management:panel_toggle_button_layer
                        } else if ((IF_GETHIDE(comp(693, 117)) == true)) {  // arch_research_management:popup_build_layer
                            int0 = comp(693, 193);  // arch_research_management:research_info_button_layer
                        } else {
                            int0 = comp(693, 118);  // arch_research_management:popup_control_layer
                            int1 = 1;
                        };
                        break;
                    }
                };
                break;
            }
            case 218: {
                switch (varbitplayer_53551) {
                    case 1:
                    case 5: {
                        if ((varclient_7216 == 0)) {
                            if ((varclient_7217 == 0)) {
                                if ((IF_GETHIDE(comp(1222, 56)) == true)) {  // skill_tree:node_confirmation_window
                                    int0 = comp(1222, 34);  // skill_tree:node_info_footer_layer
                                } else {
                                    int0 = comp(1222, 70);  // skill_tree:node_confirmation_confirm_button_layer
                                };
                            } else {
                                int0 = comp(1222, 27);  // skill_tree:tree_content_control_layer
                                int1 = script17441(0, (0 + 1));
                            };
                        } else {
                            int0 = comp(1222, 27);  // skill_tree:tree_content_control_layer
                            int1 = script17441(0, (0 + 1));
                        };
                        break;
                    }
                };
                break;
            }
        };
    };
    return [int0, int1];
}