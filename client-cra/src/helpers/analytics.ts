import RGA from 'react-ga4';

type Category = 'Button' | 'Form' | 'Purchase' | 'Search';
type Actions = 'Click' | 'Scroll' | 'Bounce' | 'Refresh';

interface SendEventProps {
  category: Category;
  action: Actions;
  label: string;
}

const sendEvent = (props: SendEventProps) => {
  RGA.event(props);
};

interface SendDataProps {
  hitType:
    | 'pageview'
    | 'event'
    | 'conversion'
    | 'purchase'
    | 'user'
    | 'pageviewstart'
    | 'pageviewend';
  page?: string;
  [x: string]: any;
}
const sendData = (props: SendDataProps) => {
  RGA.send({ ...props });
};

const setUserSession = (id: string) => {
  RGA.gtag('set', 'user_properties', id);
};

const authPageAnonymouySessionState = (sessionEnded?: boolean) => {
  sendData({ hitType: 'pageview', page: 'auth', isActive: !sessionEnded });
};

const authPageGogleLoginError = (error: Error | Record<string, any>) => {
  sendData({ hitType: 'event', errorGoogle: true, error });
};

const buttonClick = (label: string, value?: number) => {
  sendEvent({ category: 'Button', action: 'Click', label });
};

const projectCreated = () => {
  sendEvent({ category: 'Button', action: 'Click', label: 'ProjectCreated' });
};

const projectDeactivated = () => {
  sendEvent({ category: 'Button', action: 'Click', label: 'ProjectDeactivated' });
};

const projectPageView = (projectId: string) => {
  sendData({ hitType: 'pageview', label: 'ProjectDetailsView', projectId });
};

const notificationSeen = () => {
  sendData({ hitType: 'event', label: 'NotificationPanelOpen' });
};

const profilePicUpdate = () => {
  sendData({ hitType: 'event', label: 'ProfilePicUpdate' });
};

const feedbackSent = () => {
  sendData({ hitType: 'event', label: 'FeedbackSent' });
};

const logoutClick = () => {
  sendEvent({ category: 'Button', action: 'Click', label: 'Logout' });
};

const projectSuggestionSearch = (keyword: string) => {
  sendEvent({ category: 'Search', action: 'Click', label: keyword });
};

const analytics = {
  buttonClick,
  setUserSession,
  projectCreated,
  projectDeactivated,
  projectPageView,
  notificationSeen,
  profilePicUpdate,
  feedbackSent,
  logoutClick,
  projectSuggestionSearch,
  authPageAnonymouySessionState,
  authPageGogleLoginError,
  internals: {
    sendData,
    sendEvent,
  },
};
export default analytics;
