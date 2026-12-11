declare namespace API {
  type AccountPasswordBody = {
    /** Oldpassword */
    oldPassword: string;
    /** Newpassword */
    newPassword: string;
  };

  type AccountProfileBody = {
    /** Name */
    name?: string | null;
    /** Email */
    email?: string | null;
    /** Phone */
    phone?: string | null;
    /** Signature */
    signature?: string | null;
    /** Title */
    title?: string | null;
    /** Address */
    address?: string | null;
    /** Country */
    country?: string | null;
  };

  type CaptchaResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: string | null;
  };

  type CaseDirectoryBody = {
    /** Library Id */
    library_id: number;
    /** Pid */
    pid?: number;
    /** Name */
    name: string;
    /** Sort */
    sort?: number;
  };

  type CaseDirectoryItem = {
    /** Id */
    id: number;
    /** Library Id */
    library_id: number;
    /** Pid */
    pid: number;
    /** Name */
    name: string;
    /** Sort */
    sort: number;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
  };

  type CaseDirectoryItemResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: CaseDirectoryItem | null;
  };

  type CaseDirectoryTreeItem = {
    /** Id */
    id: number;
    /** Library Id */
    library_id: number;
    /** Pid */
    pid: number;
    /** Name */
    name: string;
    /** Sort */
    sort: number;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
    /** Children */
    children?: CaseDirectoryTreeItem[];
  };

  type CaseDirectoryTreeResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: CaseDirectoryTreeItem[] | null;
  };

  type CaseDirectoryUpdateBody = {
    /** Name */
    name?: string | null;
    /** Pid */
    pid?: number | null;
    /** Sort */
    sort?: number | null;
  };

  type CaseLibraryBody = {
    /** Code */
    code: string;
    /** Name */
    name: string;
    /** Description */
    description?: string | null;
    /** Owner */
    owner?: string | null;
    /** Is Active */
    is_active?: boolean;
  };

  type CaseLibraryItem = {
    /** Id */
    id: number;
    /** Code */
    code: string;
    /** Name */
    name: string;
    /** Description */
    description?: string | null;
    /** Owner */
    owner?: string | null;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
    /** Is Active */
    is_active: boolean;
  };

  type CaseLibraryItemResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: CaseLibraryItem | null;
  };

  type CaseLibraryList = {
    /** Data */
    data: CaseLibraryItem[];
    /** Total */
    total: number;
    /** Success */
    success?: boolean;
    /** Pagesize */
    pageSize: number;
    /** Current */
    current: number;
  };

  type CaseLibraryListResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: CaseLibraryList | null;
  };

  type CaseLibraryMemberInput = {
    /** Username */
    username: string;
    /** Role */
    role: string;
  };

  type CaseLibraryMemberItem = {
    /** Library Id */
    library_id: number;
    /** Username */
    username: string;
    /** Role */
    role: string;
  };

  type CaseLibraryMembersBody = {
    /** Members */
    members: CaseLibraryMemberInput[];
  };

  type CaseLibraryMembersResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: CaseLibraryMemberItem[] | null;
  };

  type CaseLibraryUpdateBody = {
    /** Code */
    code?: string | null;
    /** Name */
    name?: string | null;
    /** Description */
    description?: string | null;
    /** Owner */
    owner?: string | null;
    /** Is Active */
    is_active?: boolean | null;
  };

  type ConstantBody = {
    /** Business Code */
    business_code: string;
    /** Data Key */
    data_key?: string | null;
    /** Data Value */
    data_value: string;
    /** Pid */
    pid?: number;
    /** Business Source */
    business_source?: string;
    /** Sort */
    sort?: number;
    /** Is Active */
    is_active?: boolean;
  };

  type ConstantItem = {
    /** Id */
    id: number;
    /** Pid */
    pid: number;
    /** Data Key */
    data_key: string;
    /** Data Value */
    data_value: string;
    /** Business Code */
    business_code: string;
    /** Business Source */
    business_source: string;
    /** Sort */
    sort: number;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
    /** Is Active */
    is_active: boolean;
  };

  type ConstantItemResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: ConstantItem | null;
  };

  type ConstantList = {
    /** Data */
    data: ConstantItem[];
    /** Total */
    total: number;
    /** Success */
    success?: boolean;
    /** Pagesize */
    pageSize: number;
    /** Current */
    current: number;
  };

  type ConstantListResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: ConstantList | null;
  };

  type ConstantTreeItem = {
    /** Id */
    id: number;
    /** Pid */
    pid: number;
    /** Data Key */
    data_key: string;
    /** Data Value */
    data_value: string;
    /** Business Code */
    business_code: string;
    /** Business Source */
    business_source: string;
    /** Sort */
    sort: number;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
    /** Is Active */
    is_active: boolean;
    /** Children */
    children?: ConstantTreeItem[];
  };

  type ConstantTreeResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: ConstantTreeItem[] | null;
  };

  type ConstantUpdateBody = {
    /** Data Key */
    data_key?: string | null;
    /** Data Value */
    data_value?: string | null;
    /** Pid */
    pid?: number | null;
    /** Sort */
    sort?: number | null;
    /** Is Active */
    is_active?: boolean | null;
  };

  type ConvertParams = {
    /** Business Code */
    business_code: string;
    /** Business Source */
    business_source?: string;
    /** Pid */
    pid?: number;
    /** Keys */
    keys: string[];
  };

  type ConvertResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: Record<string, any> | null;
  };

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
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: CurrentUser | null;
  };

  type deleteCaseDirectoryParams = {
    directory_id: number;
  };

  type deleteCaseLibraryParams = {
    library_id: number;
  };

  type deleteConstantParams = {
    constant_id: number;
  };

  type deleteTestCaseParams = {
    case_id: number;
  };

  type EmptyResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: Record<string, any> | null;
  };

  type Geographic = {
    province: Region;
    city: Region;
  };

  type getCaseDirectoryParams = {
    directory_id: number;
  };

  type getCaseLibraryParams = {
    library_id: number;
  };

  type getTestCaseParams = {
    case_id: number;
  };

  type HealthResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: Record<string, any> | null;
  };

  type HTTPValidationError = {
    /** Detail */
    detail?: ValidationError[];
  };

  type listCaseDirectoriesParams = {
    library_id: number;
  };

  type listCaseLibrariesParams = {
    current?: number;
    pageSize?: number;
    keyword?: string | null;
    active?: boolean | null;
  };

  type listCaseLibraryMembersParams = {
    library_id: number;
  };

  type listConstantsParams = {
    current?: number;
    pageSize?: number;
    business_code?: string | null;
    business_source?: string | null;
    pid?: number | null;
    keyword?: string | null;
    active?: boolean | null;
  };

  type listConstantTreeParams = {
    business_code: string;
    business_source?: string;
    active_only?: boolean;
  };

  type listTestCasesParams = {
    current?: number;
    pageSize?: number;
    library_id?: number | null;
    directory_id?: number | null;
    keyword?: string | null;
    priority?: string | null;
    status?: string | null;
    case_type?: string | null;
  };

  type LoginParams = {
    /** Username */
    username?: string | null;
    /** Password */
    password?: string | null;
    /** Type */
    type?: string | null;
  };

  type LoginResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: LoginResult | null;
  };

  type LoginResult = {
    /** Type */
    type?: string | null;
    /** Currentauthority */
    currentAuthority: string;
    /** Token */
    token?: string | null;
  };

  type OutLoginResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    /** Data */
    data?: Record<string, any> | null;
  };

  type PasswordResetParams = {
    /** Username */
    username: string;
    /** Email */
    email: string;
    /** Newpassword */
    newPassword: string;
  };

  type Region = {
    /** Label */
    label: string;
    /** Key */
    key: string;
  };

  type RegisterParams = {
    /** Username */
    username: string;
    /** Email */
    email: string;
    /** Password */
    password: string;
  };

  type replaceCaseLibraryMembersParams = {
    library_id: number;
  };

  type TagItem = {
    /** Key */
    key: string;
    /** Label */
    label: string;
  };

  type TestCaseBody = {
    /** Library Id */
    library_id: number;
    /** Directory Id */
    directory_id?: number;
    /** Case Code */
    case_code?: string | null;
    /** Title */
    title: string;
    /** Priority */
    priority?: string;
    /** Case Type */
    case_type?: string;
    /** Status */
    status?: string;
    /** Precondition */
    precondition?: string | null;
    /** Description */
    description?: string | null;
    /** Tags */
    tags?: string[];
    /** Owner */
    owner?: string | null;
    /** Steps */
    steps?: TestCaseStep[];
    /** Expected Result */
    expected_result?: string | null;
  };

  type TestCaseItem = {
    /** Id */
    id: number;
    /** Library Id */
    library_id: number;
    /** Directory Id */
    directory_id: number;
    /** Case Code */
    case_code: string;
    /** Title */
    title: string;
    /** Priority */
    priority: string;
    /** Case Type */
    case_type: string;
    /** Status */
    status: string;
    /** Precondition */
    precondition?: string | null;
    /** Description */
    description?: string | null;
    /** Tags */
    tags?: string[];
    /** Owner */
    owner?: string | null;
    /** Steps */
    steps?: TestCaseStep[];
    /** Expected Result */
    expected_result?: string | null;
    /** Creator */
    creator?: string | null;
    /** Modifier */
    modifier?: string | null;
    /** Gmt Create */
    gmt_create: string;
    /** Gmt Modified */
    gmt_modified: string;
  };

  type TestCaseItemResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: TestCaseItem | null;
  };

  type TestCaseList = {
    /** Data */
    data: TestCaseItem[];
    /** Total */
    total: number;
    /** Success */
    success?: boolean;
    /** Pagesize */
    pageSize: number;
    /** Current */
    current: number;
  };

  type TestCaseListResponse = {
    /** Code */
    code?: number;
    /** Message */
    message?: string;
    data?: TestCaseList | null;
  };

  type TestCaseStep = {
    /** Step No */
    step_no: number;
    /** Action */
    action: string;
    /** Expected */
    expected: string;
  };

  type TestCaseUpdateBody = {
    /** Directory Id */
    directory_id?: number | null;
    /** Case Code */
    case_code?: string | null;
    /** Title */
    title?: string | null;
    /** Priority */
    priority?: string | null;
    /** Case Type */
    case_type?: string | null;
    /** Status */
    status?: string | null;
    /** Precondition */
    precondition?: string | null;
    /** Description */
    description?: string | null;
    /** Tags */
    tags?: string[] | null;
    /** Owner */
    owner?: string | null;
    /** Steps */
    steps?: TestCaseStep[] | null;
    /** Expected Result */
    expected_result?: string | null;
  };

  type updateCaseDirectoryParams = {
    directory_id: number;
  };

  type updateCaseLibraryParams = {
    library_id: number;
  };

  type updateConstantParams = {
    constant_id: number;
  };

  type updateTestCaseParams = {
    case_id: number;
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
