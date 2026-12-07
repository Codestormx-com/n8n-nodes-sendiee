import { INodeProperties } from 'n8n-workflow';

// Meta pixel events for a lead (POST/GET /v2.0/contacts/.../meta-events).
// The 14 events Meta accepts for chats, in Meta's spelling.
const EVENT_OPTIONS = [
  { name: 'Lead Submitted', value: 'LeadSubmitted' },
  { name: 'Qualified Lead', value: 'QualifiedLead' },
  { name: 'Viewed Product', value: 'ViewContent' },
  { name: 'Added to Cart', value: 'AddToCart' },
  { name: 'Started Checkout', value: 'InitiateCheckout' },
  { name: 'Purchase', value: 'Purchase' },
  { name: 'Left Cart', value: 'CartAbandoned' },
  { name: 'Order Placed', value: 'OrderCreated' },
  { name: 'Order Shipped', value: 'OrderShipped' },
  { name: 'Order Delivered', value: 'OrderDelivered' },
  { name: 'Order Cancelled', value: 'OrderCanceled' },
  { name: 'Order Returned', value: 'OrderReturned' },
  { name: 'Gave a Rating', value: 'RatingProvided' },
  { name: 'Wrote a Review', value: 'ReviewProvided' },
];

export const metaEventOperations: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: { show: { resource: ['metaEvent'] } },
    options: [
      {
        name: 'Send',
        value: 'send',
        description:
          'Send a Meta pixel event for a lead who came from a Click-to-WhatsApp ad. Needs the meta_events:write scope.',
        action: 'Send a meta event',
      },
      {
        name: 'List for Lead',
        value: 'list',
        description: "List the Meta events Sendiee handled for a lead, newest first. Needs the meta_events:read scope.",
        action: 'List a lead s meta events',
      },
    ],
    default: 'send',
  },
];

export const metaEventFields: INodeProperties[] = [
  {
    displayName: 'Find Lead By',
    name: 'findBy',
    type: 'options',
    options: [
      { name: 'Phone Number', value: 'phone' },
      { name: 'Contact ID', value: 'contactId' },
    ],
    default: 'phone',
    displayOptions: { show: { resource: ['metaEvent'], operation: ['send'] } },
  },
  {
    displayName: 'Phone Number',
    name: 'phone',
    type: 'string',
    required: true,
    default: '',
    placeholder: '919876543210',
    description: 'The lead\'s phone number with country code, without +',
    displayOptions: { show: { resource: ['metaEvent'], operation: ['send'], findBy: ['phone'] } },
  },
  {
    displayName: 'Contact ID',
    name: 'contactId',
    type: 'string',
    required: true,
    default: '',
    description: 'The Sendiee contact ID of the lead',
    displayOptions: {
      show: { resource: ['metaEvent'], operation: ['send'], findBy: ['contactId'] },
    },
  },
  {
    displayName: 'Contact ID',
    name: 'contactId',
    type: 'string',
    required: true,
    default: '',
    description: 'The Sendiee contact ID of the lead',
    displayOptions: { show: { resource: ['metaEvent'], operation: ['list'] } },
  },
  {
    displayName: 'Event',
    name: 'eventName',
    type: 'options',
    required: true,
    options: EVENT_OPTIONS,
    default: 'Purchase',
    description: 'The event Meta accepts for chats',
    displayOptions: { show: { resource: ['metaEvent'], operation: ['send'] } },
  },
  {
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    displayOptions: { show: { resource: ['metaEvent'], operation: ['send'] } },
    options: [
      {
        displayName: 'Value',
        name: 'value',
        type: 'number',
        default: 0,
        typeOptions: { minValue: 0 },
        description: 'Amount, for example the order total',
      },
      {
        displayName: 'Currency',
        name: 'currency',
        type: 'string',
        default: '',
        placeholder: 'INR',
        description: '3-letter code. Defaults to your account currency when Value is set.',
      },
      {
        displayName: 'Order or Reference Number',
        name: 'orderRef',
        type: 'string',
        default: '',
        placeholder: 'SO-2291',
        description:
          'The same event with the same number for the same lead is sent only once. Meta counts every copy it receives.',
      },
      {
        displayName: 'Event Time',
        name: 'eventTime',
        type: 'dateTime',
        default: '',
        description: 'When it happened, within the last 7 days. Defaults to now.',
      },
      {
        displayName: 'Country Code',
        name: 'countryCode',
        type: 'string',
        default: '',
        placeholder: '91',
        description: 'For a local phone number only',
      },
    ],
  },
  {
    displayName: 'Limit',
    name: 'limit',
    type: 'number',
    typeOptions: { minValue: 1, maxValue: 200 },
    default: 50,
    description: 'Max number of results to return',
    displayOptions: { show: { resource: ['metaEvent'], operation: ['list'] } },
  },
];
