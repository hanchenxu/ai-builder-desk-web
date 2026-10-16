declare namespace API {
  type CurrentUser = {
    /** Name */
    name: string;
    /** Avatar */
    avatar: string;
    /** Userid */
    userid: string;
    /** Email */
    email: string;
    /** Signature */
    signature: string;
    /** Title */
    title: string;
    /** Group */
    group: string;
    /** Tags */
    tags: TagItem[];
    /** Notifycount */
    notifyCount: number;
    /** Unreadcount */
    unreadCount: number;
    /** Country */
    country: string;
    geographic: Geographic;
    /** Address */
    address: string;
    /** Phone */
    phone: string;
    /** Access */
    access: string;
  };

  type CurrentUserResponse = {
    /** Success */
    success: boolean;
    data: CurrentUser;
  };

  type Geographic = {
    province: Region;
    city: Region;
  };

  type HTTPValidationError = {
    /** Detail */
    detail?: ValidationError[];
  };

  type listRuleParams = {
    current?: number;
    pageSize?: number;
    name?: string | null;
    sorter?: string | null;
    filter?: string | null;
  };

  type LoginParams = {
    /** Username */
    username?: string | null;
    /** Password */
    password?: string | null;
    /** Type */
    type?: string | null;
  };

  type LoginResult = {
    /** Status */
    status: string;
    /** Type */
    type?: string | null;
    /** Currentauthority */
    currentAuthority: string;
    /** Token */
    token?: string | null;
  };

  type OutLoginResponse = {
    /** Data */
    data: Record<string, any>;
    /** Success */
    success: boolean;
  };

  type Region = {
    /** Label */
    label: string;
    /** Key */
    key: string;
  };

  type removeRuleParams = {
    key: number;
  };

  type RuleBody = {
    /** Name */
    name: string;
    /** Desc */
    desc: string;
  };

  type RuleList = {
    /** Data */
    data: RuleListItem[];
    /** Total */
    total: number;
    /** Success */
    success: boolean;
    /** Pagesize */
    pageSize: number;
    /** Current */
    current: number;
  };

  type RuleListItem = {
    /** Key */
    key: number;
    /** Disabled */
    disabled: boolean;
    /** Href */
    href: string;
    /** Avatar */
    avatar: string;
    /** Name */
    name: string;
    /** Owner */
    owner: string;
    /** Desc */
    desc: string;
    /** Callno */
    callNo: number;
    /** Status */
    status: number;
    /** Updatedat */
    updatedAt: string;
    /** Createdat */
    createdAt: string;
    /** Progress */
    progress: number;
  };

  type TagItem = {
    /** Key */
    key: string;
    /** Label */
    label: string;
  };

  type updateRuleParams = {
    key: number;
  };

  type ValidationError = {
    /** Location */
    loc: (string | number)[];
    /** Message */
    msg: string;
    /** Error Type */
    type: string;
    /** Input */
    input?: any;
    /** Context */
    ctx?: Record<string, any>;
  };
}
