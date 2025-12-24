import { lazy } from 'react';

import { QueryClient } from '@tanstack/react-query';
import { RouteObject } from 'react-router-dom';

import { AppRoutePaths, AppRouterFullPath } from '@constants/appRoutes';
import { WithSecondaryAppBar } from '@hoc/WithSecondaryAppBar';
import { chatLoaders, manageProjectLoaders, postEditorLoaders } from '@loaders/index';

import { LazyRoute } from '../LazyRoute';

const HomePage = lazy(() => import('@pages/Home'));
const ChatPage = lazy(() => import('@pages/Chat'));
const MyJobsPage = lazy(() => import('@pages/MyJobs'));
const ProfilePage = lazy(() => import('@pages/Profile'));
const PostEditorPage = lazy(() => import('@pages/PostEditor'));
const CreateProjectPage = lazy(() => import('@pages/project/Create'));
const ManageYourBids = lazy(() => import('@pages/project/manage/ManageBids'));
const ManageProject = lazy(() => import('@pages/project/manage/ManageProjectById'));
const LogoutPage = lazy(() => import('@pages/Logout'));
const NotificationPage = lazy(() => import('@pages/Notifications'));
const MoreMenuPage = lazy(() => import('@pages/MoreMenu'));

interface Props {
  queryClient: QueryClient;
}

export default ({ queryClient }: Props) => ({
  // Private routes:
  private: [
    {
      /**
       * ALL ROUTES WITH SECONDARY APP BAR
       */
      element: <WithSecondaryAppBar />,
      children: [
        {
          path: AppRoutePaths.home,
          index: true,
          element: (
            <LazyRoute>
              <HomePage />
            </LazyRoute>
          ),
        },
        {
          path: AppRoutePaths.myJobs,
          element: (
            <LazyRoute>
              <MyJobsPage />
            </LazyRoute>
          ),
        },
        {
          path: AppRouterFullPath['project.manage.bids'],
          element: (
            <LazyRoute>
              <ManageYourBids />
            </LazyRoute>
          ),
        },
      ],
    },

    // Listing and it's children
    {
      path: AppRoutePaths.menu,
      element: (
        <LazyRoute>
          <MoreMenuPage />
        </LazyRoute>
      ),
    },
    {
      path: AppRoutePaths.notifications,
      shouldRevalidate: () => false,
      element: (
        <LazyRoute>
          <NotificationPage />
        </LazyRoute>
      ),
    },
    {
      path: AppRoutePaths.logout,
      shouldRevalidate: () => false,
      element: (
        <LazyRoute>
          <LogoutPage />
        </LazyRoute>
      ),
    },
    {
      loader: postEditorLoaders.fetchExistingPostDetails(),
      path: AppRoutePaths.postEditor({ id: ':id' }),
      shouldRevalidate: () => false,
      element: (
        <LazyRoute>
          <PostEditorPage />
        </LazyRoute>
      ),
    },

    {
      loader: chatLoaders.preloadActiveChatRooms(queryClient),
      shouldRevalidate: ({ currentParams, nextParams }) => currentParams.id !== nextParams.id,
      path: AppRoutePaths.chat,
      element: (
        <LazyRoute>
          <ChatPage />
        </LazyRoute>
      ),
    },
    {
      path: AppRoutePaths.project.index,
      children: [
        {
          path: AppRoutePaths.project.create,
          element: (
            <LazyRoute>
              <CreateProjectPage />
            </LazyRoute>
          ),
        },
        {
          path: AppRoutePaths.project.manage.index,
          children: [
            {
              loader: manageProjectLoaders.fetchProjectDetails(),
              path: AppRoutePaths.project.manage.byId({ id: ':id' }),
              element: (
                <LazyRoute>
                  <ManageProject />
                </LazyRoute>
              ),
            },
          ],
        },
      ],
    },

    {
      path: AppRoutePaths.profile,
      element: (
        <LazyRoute>
          <ProfilePage />
        </LazyRoute>
      ),
    },
  ] as RouteObject[],
});
