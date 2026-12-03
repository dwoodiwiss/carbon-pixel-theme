import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DataTable, Table, TableHead, TableRow, TableHeader, TableBody, TableCell, TableContainer, TableToolbar,
  TableToolbarContent, TableToolbarSearch, TableBatchActions, TableBatchAction, TableSelectAll, TableSelectRow,
  Button, Tag, Pagination, PaginationNav,
} from '@carbon/react';
import { TrashCan, Download } from '@carbon/icons-react';

const meta: Meta = { title: 'Components/Data table and pagination' };
export default meta;
type Story = StoryObj;

const headers = [
  { key: 'version', header: 'Version' },
  { key: 'status', header: 'Status' },
  { key: 'author', header: 'Author' },
  { key: 'region', header: 'Region' },
  { key: 'time', header: 'Time' },
];
const rows = [
  { id: 'a', version: 'v2.14.0', status: 'Live', author: 'm.okafor', region: 'us-south', time: '14:02' },
  { id: 'b', version: 'v2.14.0', status: 'Live', author: 'm.okafor', region: 'eu-de', time: '13:48' },
  { id: 'c', version: 'v2.13.2', status: 'Rolled back', author: 'j.lindqvist', region: 'jp-tok', time: 'Yesterday' },
  { id: 'd', version: 'v2.13.1', status: 'Superseded', author: 'a.chen', region: 'All', time: 'Mon 09:12' },
];
const tagType = (s: string) => (s === 'Live' ? 'green' : s === 'Rolled back' ? 'red' : 'gray');

export const Table1: Story = {
  name: 'Table',
  tags: ['visual'],
  render: () => (
    <DataTable rows={rows} headers={headers} isSortable>
      {({ rows, headers, getTableProps, getHeaderProps, getRowProps, getSelectionProps, getToolbarProps, getBatchActionProps, selectedRows, getTableContainerProps }) => {
        const batch = getBatchActionProps();
        return (
          <TableContainer title="Recent deployments" description="payments-api" {...getTableContainerProps()}>
            <TableToolbar {...getToolbarProps()}>
              <TableBatchActions {...batch}>
                <TableBatchAction renderIcon={TrashCan}>Delete</TableBatchAction>
                <TableBatchAction renderIcon={Download}>Export</TableBatchAction>
              </TableBatchActions>
              <TableToolbarContent aria-hidden={batch.shouldShowBatchActions}>
                <TableToolbarSearch persistent placeholder="Search deployments" />
                <Button kind="primary">Deploy</Button>
              </TableToolbarContent>
            </TableToolbar>
            <Table {...getTableProps()} aria-label="Deployments">
              <TableHead>
                <TableRow>
                  <TableSelectAll {...getSelectionProps()} />
                  {headers.map((h) => {
                    const { key, ...rest } = getHeaderProps({ header: h });
                    return <TableHeader key={key} {...rest}>{h.header}</TableHeader>;
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, i) => {
                  const { key, ...rest } = getRowProps({ row });
                  return (
                    <TableRow key={key} {...rest} isSelected={i === 1 || undefined}>
                      <TableSelectRow {...getSelectionProps({ row })} checked={i === 1} />
                      {row.cells.map((c) => (
                        <TableCell key={c.id}>{c.info.header === 'status' ? <Tag type={tagType(String(c.value))}>{c.value}</Tag> : c.value}</TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            {void selectedRows}
          </TableContainer>
        );
      }}
    </DataTable>
  ),
};

export const Paging: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ maxWidth: 800, display: 'grid', gap: 32 }}>
      <Pagination totalItems={103} pageSize={10} pageSizes={[10, 20, 50]} page={3} />
      <PaginationNav totalItems={12} itemsShown={6} page={2} />
    </div>
  ),
};
