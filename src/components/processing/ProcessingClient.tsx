'use client';

'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowPathIcon,
  PlayIcon,
  DocumentTextIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ProcessingClient() {
      id: 'upload',
      name: 'آپلود ویدئو',
      status: 'completed',
      progress: 100,
      description: 'فایل ویدئو با موفقیت آپلود شد',
      estimatedTime: 'تکمیل شده',
    }
