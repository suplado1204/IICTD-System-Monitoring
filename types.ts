
export enum TabType {
  BASIC = 'Basic',
  NETWORK = 'Network',
  HARDWARE = 'Hardware',
  ACCOUNTS = 'Accounts',
  EXTENSION = 'Extension',
  INSTALLATION = 'Installation'
}

export type UserType = 
  | 'Administrator' 
  | 'Super user' 
  | 'Standard User' 
  | 'Viewer' 
  | 'Guest User';

export type NavTab = 
  | "Dashboard"
  | "Users"
  | "New User Registration"
  | "RBAC"
  | "Asset management"
  | "New Asset"
  | "allocated pole"
  | "Spare Pole"
  | "Borrowing Pole"
  | "Returned"
  | "Borrowed"
  | "Disposal Pole"
  | "Tools"
  | "Disposal"
  | "Transfer"
  | "PC NAMING CONVENTION"
  | "NCI"
  | "Roll-out"
  | "Zimbra and NC"
  | "Helpdesk"
  | "Ticket List"
  | "Ticket Form"
  | "Category"
  | "Service"
  | "Component Type"
  | "Job Order"
  | "Custom Report"
  | "Summary Report"
  | "Performance Report"
  | "Barcode"
  | "Single Generation"
  | "Batch Generation"
  | "Mapping"
  | "OFFICE LOCATOR";

export type InventorySubTab = "New Asset" | "allocated pole" | "Spare Pole" | "Returned" | "Borrowed" | "Disposal Pole" | "Tools" | "Disposal" | "Transfer" | "Central Office" | "Field Office";

export interface User {
  name: string;
  role: string;
  employeeId: string;
  avatar: string;
  type: UserType;
}

export interface SystemUser {
  idNumber: string;
  firstName: string;
  middleInitial: string;
  lastName: string;
  username: string;
  tempPassword?: string;
  zimbraAcct: string;
  mobileNumber: string;
  designation: string;
  department: string;
  division: string;
  district: string;
  office: string;
  type: UserType;
  status: 'Active' | 'Inactive';
  profileImages?: string[];
}

export interface AssetData {
  divisionOffice: string;
  districtOffice: string;
  areaBase: string;
  branchOffice: string;
  computerName: string;
  branch: string;
  pcUser: string;
  password: string;
  macLan: string;
  macWifi: string;
  oldPcName: string;
  status: string;
  remarks: string;
  inventoryCategory?: InventorySubTab;
  inventoryYear?: string;
  fullName?: string;
  employeeId?: string;
  assignedInventory?: string;
  brandName?: string;
  specification?: string;
  serialNo?: string;
  barcodeNo?: string;
  department?: string;
  designation?: string;
  condition?: string;
  dateDeployed?: string;
  inputByFE?: string;
  location?: string;
  equipmentType?: string;
  description?: string;
  referenceNo?: string;
  currentEmployeeId?: string;
  currentFullName?: string;
  newEmployeeId?: string;
  newFullName?: string;
  equipmentTransfer?: string;
  statusUpdatedAt?: string;
}

export const INITIAL_ASSET_DATA: AssetData = {
  divisionOffice: '',
  districtOffice: '',
  areaBase: '',
  branchOffice: '',
  computerName: '',
  branch: '',
  pcUser: '',
  password: '',
  macLan: '',
  macWifi: '',
  oldPcName: '',
  status: '',
  remarks: '',
  inventoryCategory: 'New Asset',
  inventoryYear: new Date().getFullYear().toString()
};

export interface RolloutData {
  threeCX: {
    installationDate: string;
    mobile: string;
    companyIssued: boolean;
    status: string;
  };
  rustDesk: {
    installationDate: string;
    id: string;
    password: string;
    status: string;
  };
  seqrite: {
    installationDate: string;
    status: string;
  };
}

export const INITIAL_ROLLOUT_DATA: RolloutData = {
  threeCX: {
    installationDate: '',
    mobile: '',
    companyIssued: false,
    status: 'Pending'
  },
  rustDesk: {
    installationDate: '',
    id: '',
    password: '',
    status: 'Pending'
  },
  seqrite: {
    installationDate: '',
    status: 'Pending'
  }
};