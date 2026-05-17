import { billsStateSchema, type BillsState } from '../../models/bills.model';
import { SliceEngine } from '../slice-engine';

export interface BillsSliceState extends BillsState {}

export class BillsSlice extends SliceEngine<BillsSliceState, Partial<BillsSliceState>> {
  public readonly sliceName = 'bills';

  protected initialState: BillsSliceState = {
    enabledBills: ['electricity', 'water', 'internet'],
    billHistory: [],
    lastLoggedPerBill: {},
    monthlyStatus: {},
  };

  public override validate(state: BillsSliceState): void {
    billsStateSchema.parse(state);
  }
}

export function createBillsSlice(): BillsSlice {
  return new BillsSlice();
}
